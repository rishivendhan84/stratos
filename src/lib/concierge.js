/* Concierge transport layer (OpenAI).
 *
 * Two modes, picked automatically from environment variables:
 *
 *   1. Proxy mode (recommended for production) — if VITE_CHAT_API_URL is set,
 *      the browser POSTs the conversation to your own backend, which holds the
 *      OpenAI key server-side. Nothing secret reaches the client.
 *
 *   2. Direct mode (quick start / demo) — if only VITE_OPENAI_API_KEY is set,
 *      the browser calls the OpenAI API directly. Easy to stand up, but the
 *      key is shipped to the client, so use a key you can rotate and keep it to
 *      a demo/staging environment.
 *
 * If neither is configured, sendConcierge() throws CONFIG_MISSING and the UI
 * falls back to the built-in scripted replies — so the widget always works.
 */

import { SYSTEM_PROMPT } from './conciergePrompt.js';

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY?.trim();
const PROXY_URL = import.meta.env.VITE_CHAT_API_URL?.trim();
const MODEL = import.meta.env.VITE_OPENAI_MODEL?.trim() || 'gpt-4o';
const MAX_TOKENS = Number(import.meta.env.VITE_OPENAI_MAX_TOKENS) || 1024;
// Optional: point at Azure OpenAI / a compatible gateway. Defaults to OpenAI.
const BASE_URL =
  import.meta.env.VITE_OPENAI_BASE_URL?.trim()?.replace(/\/$/, '') ||
  'https://api.openai.com/v1';

export const CONFIG_MISSING = 'CONFIG_MISSING';

/** True when the concierge can reach a live model (proxy or direct). */
export function conciergeIsLive() {
  return Boolean(PROXY_URL || API_KEY);
}

/** Which transport is active — handy for the status label / debugging. */
export function conciergeMode() {
  if (PROXY_URL) return 'proxy';
  if (API_KEY) return 'direct';
  return 'fallback';
}

function extractText(data) {
  // OpenAI Chat Completions shape: { choices: [{ message: { content } }] }
  const choice = data?.choices?.[0]?.message?.content;
  if (choice) return choice.toString().trim();
  // Common proxy shapes.
  return (data?.text ?? data?.reply ?? data?.message ?? '').toString().trim();
}

/**
 * Send the conversation and resolve with the assistant's reply text.
 * @param {Array<{role:'user'|'assistant', content:string}>} history
 * @param {AbortSignal} [signal]
 * @returns {Promise<string>}
 */
export async function sendConcierge(history, signal) {
  if (!conciergeIsLive()) {
    const err = new Error('Concierge API is not configured.');
    err.code = CONFIG_MISSING;
    throw err;
  }

  let res;
  if (PROXY_URL) {
    res = await fetch(PROXY_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, system: SYSTEM_PROMPT, messages: history }),
      signal,
    });
  } else {
    res = await fetch(`${BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        // OpenAI takes the system prompt as the first message in the array.
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
      }),
      signal,
    });
  }

  if (!res.ok) {
    let detail = '';
    try {
      const body = await res.json();
      detail = body?.error?.message || JSON.stringify(body);
    } catch {
      detail = await res.text().catch(() => '');
    }
    throw new Error(`Concierge request failed (${res.status}): ${detail}`);
  }

  const data = await res.json();
  const text = extractText(data);
  if (!text) throw new Error('Concierge returned an empty reply.');
  return text;
}
