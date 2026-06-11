# Stratos — React multipage website

Custom AI agents that run your workflows 24/7, with a human in the loop. This is the
marketing site, built as a **multipage React app** (Vite + React Router) — a full
conversion of the original `stratos.html` single-file design into componentized,
routed React with all interactivity preserved.

## Stack

- **Vite 5** + **React 18**
- **React Router 6** for client-side multipage routing
- Plain CSS design-token system (dark/light theme) — no UI framework
- **Node/Express server** (`server/`) — serves the production build and proxies
  the concierge chatbot to OpenAI, keeping the API key server-side

## Getting started

```bash
npm install
cp .env.example .env   # then set OPENAI_API_KEY (optional — see below)

# Terminal 1 — chat proxy (port 8787)
npm run dev:server

# Terminal 2 — Vite dev server (port 5173, proxies /api/* to 8787)
npm run dev
```

Without `OPENAI_API_KEY`, everything still works: the concierge widget detects
that the proxy is unconfigured and falls back to scripted demo replies.

## Production

```bash
npm run build   # → dist/
npm start       # Express serves dist/ + /api/chat on $PORT (default 8787)
```

The server handles the SPA fallback (deep links like `/pricing` resolve), sets
immutable cache headers on hashed assets, and exposes:

| Endpoint          | Purpose                                                    |
| ----------------- | ---------------------------------------------------------- |
| `POST /api/chat`  | Concierge proxy → OpenAI. Body: `{ messages: [...] }`      |
| `GET /api/health` | `{ ok, live }` — whether a model key is configured         |

### Chatbot security model

- The OpenAI key is read from `OPENAI_API_KEY` (no `VITE_` prefix) **only** by
  `server/index.js`. It is never bundled into client JS.
- The system prompt lives in `server/conciergePrompt.js` and is injected
  server-side, so it doesn't ship to visitors either.
- The browser sends only `{ messages }`; model, max tokens and system prompt are
  pinned server-side so the endpoint can't be repurposed as an open OpenAI
  gateway. Requests are validated (role/length/count caps) and rate-limited
  per IP (set `TRUST_PROXY` when behind a load balancer).
- Upstream OpenAI errors are logged server-side and never forwarded to the
  client.

### Deploying

- **Node host (Render, Railway, Fly, a VPS, Docker…):** `npm run build`, then
  `npm start` with `OPENAI_API_KEY` (and optionally `PORT`, `TRUST_PROXY=1`
  behind a proxy) set in the platform's environment — not in a committed file.
- **Static host (Netlify/Vercel/S3) for the site only:** deploy `dist/`, add a
  catch-all rewrite to `index.html`, and point `VITE_CHAT_API_URL` (build-time)
  at wherever you host the chat proxy — e.g. a serverless function that mirrors
  `POST /api/chat` from `server/index.js`.

## Routes

| Path        | Page      | Contents                                                      |
| ----------- | --------- | ------------------------------------------------------------ |
| `/`         | Home      | Hero, interactive **Workflow Visualizer**, problem, proof, CTA |
| `/services` | Services  | Services bento, process steps, tech stack                    |
| `/products` | Products  | The four built agents                                        |
| `/work`     | Work      | Featured case study + proof metrics                          |
| `/pricing`  | Pricing   | Two-step engagement + FAQ                                     |
| `/about`    | About     | Founder/philosophy + proof + FAQ                             |
| `/contact`  | Contact   | Lead form (Book Free Demo / POC)                             |
| `*`         | 404       | Not-found fallback                                           |

## Project structure

```
server/
  index.js                  # Express: /api/chat proxy + serves dist/ (SPA fallback)
  conciergePrompt.js        # concierge system prompt (server-side only)
src/
  main.jsx                  # entry: ErrorBoundary + Router + ThemeProvider
  App.jsx                   # layout shell + routes + scroll/anchor manager
  index.css                 # all design tokens + component styles
  theme.jsx                 # dark/light theme context (respects prefers-color-scheme)
  data/visualizer.js        # workflow scenarios, node icons
  lib/
    concierge.js            # chat transport: POSTs history to /api/chat
    conciergePrompt.js      # client copy: greeting + suggestion chips only
  components/
    Nav.jsx                 # sticky nav, mobile burger, active link, theme toggle
    Footer.jsx              # footer + newsletter
    BackgroundFX.jsx        # grain + grid + glow orbs
    BrandMark.jsx           # logo mark
    ErrorBoundary.jsx       # graceful full-page error fallback
    WorkflowVisualizer.jsx  # n8n-style staged execution w/ human-in-the-loop pause
    ChatbotConcierge.jsx    # concierge UI (live via /api/chat, scripted fallback)
    LeadForm.jsx            # validated lead form (wire to POST /api/lead)
    sections.jsx            # shared reusable sections (services, products, pricing, FAQ…)
  pages/                    # one file per route
```

## Remaining integration point

- **Lead form** — `src/components/LeadForm.jsx` currently shows a success state
  without persisting. Wire it to a `POST /api/lead` handler (CRM, email, or DB)
  in `server/index.js` when ready.

The original single-file design is preserved at `stratos.html` for reference.
