/* Concierge transport layer.
 *
 * The browser never talks to OpenAI and never holds an API key. It POSTs
 * the conversation history to the chat proxy (server/index.js by default),
 * which holds the key, the model choice and the system prompt server-side.
 *
 * Endpoint resolution:
 *   - VITE_CHAT_API_URL, if set (e.g. an external serverless function)
 *   - otherwise /api/chat — same origin, served by server/index.js in
 *     production and proxied there by Vite in dev.
 *
 * If the proxy reports it is unconfigured (or can't be reached), the UI
 * falls back to the built-in scripted replies — the widget is never dead.
 */

const CHAT_URL = import.meta.env.VITE_CHAT_API_URL?.trim() || '/api/chat';
const USING_DEFAULT_PROXY = !import.meta.env.VITE_CHAT_API_URL?.trim();

export const CONFIG_MISSING = 'CONFIG_MISSING';

/**
 * Ask the proxy whether a live model is configured. Only the bundled
 * server exposes /api/health; for a custom VITE_CHAT_API_URL we assume
 * live and rely on per-request fallback.
 * @returns {Promise<boolean>}
 */
export async function conciergeIsLive() {
  if (!USING_DEFAULT_PROXY) return true;
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return false;
    const data = await res.json();
    return Boolean(data?.live);
  } catch {
    return false;
  }
}

function extractText(data) {
  // Bundled proxy shape: { text }. Tolerate other common proxy shapes,
  // including a raw OpenAI Chat Completions response.
  const choice = data?.choices?.[0]?.message?.content;
  if (choice) return choice.toString().trim();
  return (data?.text ?? data?.reply ?? data?.message ?? '').toString().trim();
}

/**
 * Send the conversation and resolve with the assistant's reply text.
 * @param {Array<{role:'user'|'assistant', content:string}>} history
 * @param {AbortSignal} [signal]
 * @returns {Promise<string>}
 */
export async function sendConcierge(history, signal) {
  const res = await fetch(CHAT_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ messages: history }),
    signal,
  });

  if (!res.ok) {
    let code = '';
    let detail = '';
    try {
      const body = await res.json();
      code = body?.error?.code || '';
      detail = body?.error?.message || JSON.stringify(body);
    } catch {
      detail = await res.text().catch(() => '');
    }
    const err = new Error(`Concierge request failed (${res.status}): ${detail}`);
    if (res.status === 503 || code === 'config_missing') err.code = CONFIG_MISSING;
    throw err;
  }

  const data = await res.json();
  const text = extractText(data);
  if (!text) throw new Error('Concierge returned an empty reply.');
  return text;
}
