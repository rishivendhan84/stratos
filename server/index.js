/* Stratos production server.
 *
 * Two jobs:
 *   1. POST /api/chat — the concierge proxy. Holds the OpenAI API key
 *      server-side; the browser only ever sends conversation history.
 *      Model, token limits and the system prompt are pinned here so the
 *      endpoint can't be repurposed as a general OpenAI gateway.
 *   2. Serve the built site (dist/) with an SPA fallback in production.
 *
 * Configuration comes from environment variables (see .env.example);
 * a local .env file is loaded automatically if present.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { SYSTEM_PROMPT } from './conciergePrompt.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

/* ── .env loader (no dotenv dependency) ── */
function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (!(m[1] in process.env)) process.env[m[1]] = value;
  }
}
loadEnvFile(path.join(ROOT, '.env'));

const PORT = Number(process.env.PORT) || 8787;
const API_KEY = process.env.OPENAI_API_KEY?.trim();
const MODEL = process.env.OPENAI_MODEL?.trim() || 'gpt-4o';
const MAX_TOKENS = Number(process.env.OPENAI_MAX_TOKENS) || 1024;
const BASE_URL =
  process.env.OPENAI_BASE_URL?.trim()?.replace(/\/$/, '') || 'https://api.openai.com/v1';

// Abuse limits for the public endpoint.
const MAX_MESSAGES = 40; // turns per request
const MAX_CHARS = 4000; // per message
const RATE_LIMIT = 20; // requests per IP…
const RATE_WINDOW_MS = 60_000; // …per minute
const UPSTREAM_TIMEOUT_MS = 30_000;

if (!API_KEY) {
  console.warn(
    '[stratos] OPENAI_API_KEY is not set — /api/chat will return 503 and the ' +
      'widget will fall back to scripted demo replies.'
  );
}

/* ── Simple in-memory per-IP rate limiter ── */
const hits = new Map(); // ip -> { count, windowStart }
function rateLimited(ip) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    hits.set(ip, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of hits) {
    if (now - entry.windowStart > RATE_WINDOW_MS) hits.delete(ip);
  }
}, RATE_WINDOW_MS).unref();

/* ── Request validation ── */
function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES)
    return null;
  const clean = [];
  for (const m of messages) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) return null;
    if (typeof m.content !== 'string' || !m.content.trim()) return null;
    if (m.content.length > MAX_CHARS) return null;
    clean.push({ role: m.role, content: m.content });
  }
  if (clean[0].role !== 'user') return null;
  return clean;
}

const app = express();
app.disable('x-powered-by');
// Only trust X-Forwarded-For when explicitly behind a known proxy/LB.
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, live: Boolean(API_KEY) });
});

app.post('/api/chat', async (req, res) => {
  if (!API_KEY) {
    return res.status(503).json({ error: { code: 'config_missing', message: 'Chat is not configured.' } });
  }
  if (rateLimited(req.ip)) {
    return res.status(429).json({ error: { code: 'rate_limited', message: 'Too many requests. Try again shortly.' } });
  }
  const messages = validateMessages(req.body?.messages);
  if (!messages) {
    return res.status(400).json({ error: { code: 'bad_request', message: 'Invalid messages payload.' } });
  }

  try {
    const upstream = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });

    if (!upstream.ok) {
      // Log the detail server-side; never forward upstream error bodies
      // (they can include account/key context) to the browser.
      const detail = await upstream.text().catch(() => '');
      console.error(`[stratos] OpenAI error ${upstream.status}: ${detail.slice(0, 500)}`);
      return res
        .status(502)
        .json({ error: { code: 'upstream_error', message: 'The assistant is unavailable right now.' } });
    }

    const data = await upstream.json();
    const text = data?.choices?.[0]?.message?.content?.toString().trim();
    if (!text) {
      return res
        .status(502)
        .json({ error: { code: 'empty_reply', message: 'The assistant returned an empty reply.' } });
    }
    res.json({ text });
  } catch (err) {
    console.error('[stratos] /api/chat failed:', err);
    res
      .status(502)
      .json({ error: { code: 'upstream_error', message: 'The assistant is unavailable right now.' } });
  }
});

/* ── Static site (production) ──
   Serves the Vite build with an SPA fallback so deep links like /pricing
   resolve. Run `npm run build` first; in dev, Vite serves the app and
   proxies /api/* here instead. */
const DIST = path.join(ROOT, 'dist');
if (fs.existsSync(DIST)) {
  app.use(
    express.static(DIST, {
      index: 'index.html',
      setHeaders(res, filePath) {
        // Hashed assets are immutable; index.html must revalidate.
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('cache-control', 'public, max-age=31536000, immutable');
        } else {
          res.setHeader('cache-control', 'no-cache');
        }
      },
    })
  );
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.setHeader('cache-control', 'no-cache');
    res.sendFile(path.join(DIST, 'index.html'));
  });
} else {
  console.warn('[stratos] dist/ not found — API only. Run `npm run build` to serve the site.');
}

app.listen(PORT, () => {
  console.log(`[stratos] server listening on http://localhost:${PORT} (chat: ${API_KEY ? 'live' : 'fallback'})`);
});
