# Stratos — React multipage website

Custom AI agents that run your workflows 24/7, with a human in the loop. This is the
marketing site, built as a **multipage React app** (Vite + React Router) — a full
conversion of the original `stratos.html` single-file design into componentized,
routed React with all interactivity preserved.

## Stack

- **Vite 5** + **React 18**
- **React Router 6** for client-side multipage routing
- Plain CSS design-token system (dark/light theme) — no UI framework

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build → http://localhost:4173
```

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
src/
  main.jsx                  # entry: Router + ThemeProvider
  App.jsx                   # layout shell + routes + scroll/anchor manager
  index.css                 # all design tokens + component styles
  theme.jsx                 # dark/light theme context (respects prefers-color-scheme)
  hooks/useReveal.js        # scroll-reveal + count-up, re-runs per route
  data/visualizer.js        # workflow scenarios, node icons
  components/
    Nav.jsx                 # sticky nav, mobile burger, active link, theme toggle
    Footer.jsx              # footer + newsletter
    BackgroundFX.jsx        # grain + grid + glow orbs
    BrandMark.jsx           # logo mark
    WorkflowVisualizer.jsx  # n8n-style staged execution w/ human-in-the-loop pause
    ChatbotConcierge.jsx    # rule-based concierge (wire to POST /api/chat)
    LeadForm.jsx            # validated lead form (wire to POST /api/lead)
    sections.jsx            # shared reusable sections (services, products, pricing, FAQ…)
  pages/                    # one file per route
```

## Wiring to a backend (production)

Two front-end-only integration points are clearly marked in the code:

- **Lead form** — `src/components/LeadForm.jsx`: replace the success-state stub with
  `POST /api/lead`.
- **Concierge chatbot** — `src/components/ChatbotConcierge.jsx`: the grounded rule-based
  replies can be swapped for `POST /api/chat` (Claude).

## Deployment note

This is an SPA using `BrowserRouter`. When hosting statically, configure a catch-all
rewrite to `index.html` (e.g. Netlify `_redirects`, Vercel rewrites, or nginx
`try_files $uri /index.html`) so deep links like `/pricing` resolve.

The original single-file design is preserved at `stratos.html` for reference.
