# Stratos — Website PRD (v1.0)

**Product:** Marketing & lead-generation website for **Stratos**, an AI agency building custom AI agents and chatbots.
**Author:** (Founder, MERN/full-stack developer)
**Status:** Draft for build · MVP target = 2 sprints
**Companion doc:** *AI-Agency-Website-Strategy-Reference.md* (rationale, research, benchmarks, citations)

---

## 1. Overview

### 1.1 Problem
Marketing teams, agencies, and product teams lose hours to repetitive manual work. They want AI that actually runs their workflows — reliably, around the clock — without giving up human control over what matters.

### 1.2 Product
Stratos designs and builds **custom AI agents and chatbots** that automate client workflows with a **human-in-the-loop**, delivering significant time reduction and 24/7 operation. The website's job is to communicate this clearly, prove it with real built products, and convert visitors into **free demo / POC** requests.

### 1.3 Core promise (one line)
> **Custom AI agents that run your workflows 24/7 — with a human in the loop where it matters.**

### 1.4 Strategic concept: "the website is the demo"
Stratos sells AI agents, chatbots, and web development. The site must visibly *be* all three: a working AI chatbot concierge, an interactive **n8n-style workflow visualizer**, a fast React build, and AI-search optimization Stratos can point to as a live case study. Experiencing the site = watching Stratos do the work.

---

## 2. Goals & Success Metrics

### 2.1 Primary goal
Convert qualified visitors into **booked free demo / POC requests**.

### 2.2 KPIs
| Metric | Target |
|---|---|
| Primary CTA conversion (demo/POC request) | 8–12% of relevant sessions |
| Workflow-visualizer engagement (interacted ≥1) | ≥ 40% of homepage visitors |
| Chatbot concierge engagement | ≥ 25% of homepage visitors |
| Largest Contentful Paint (LCP) | < 2.0s |
| Core Web Vitals | All green |
| Lighthouse Performance (mobile) | ≥ 90 |
| AI-search citations (ChatGPT/Perplexity/AI Overviews) | Baseline established + growing post-launch |

### 2.3 Non-goals (MVP)
- No user accounts/auth, no client dashboard, no billing/payments.
- No full drag-and-drop workflow *editor* (visualizer is curated/animated — see §7).
- No multi-language (English only at launch).
- No e-commerce.

---

## 3. Target Users & Personas

| Persona | Goals | What convinces them | Primary page focus |
|---|---|---|---|
| **Marketing Manager** | Content at scale, hours saved, 24/7 output | Real built agents, before/after time metrics, content quality | Products (Content agent), case studies |
| **Business Owner** | ROI, efficiency, low-risk way to start | Outcomes, transparent process, free POC | Hero, outcomes, pricing logic, CTA |
| **Product Manager** | Reliable agents, integration into stack, control | Human-in-the-loop, architecture, integrations, security | Workflow visualizer, process, integrations, FAQ |

**Dual-audience rule:** every major section must serve both the *business* reader (outcome/ROI) and the *technical* reader (how it works / control / integration) without diluting either.

**Geography/Language:** Global, English.

---

## 4. Positioning & Messaging

### 4.1 Value proposition
Stratos builds **custom AI agents and chatbots** that cut hours of repetitive work for marketing teams, agencies, and product teams — running 24/7, with a human in the loop so you stay in control.

### 4.2 Headline options (to A/B test)
- "Your workflows, automated. Your judgment, preserved."
- "Custom AI agents that work 24/7 — with you in control."
- "Stop doing the work a custom AI agent could run for you."

### 4.3 Supporting pillars (repeat across site)
1. **Custom, not cookie-cutter** — agents built around *your* workflow.
2. **Human-in-the-loop** — approval/oversight nodes where it matters.
3. **Significant time reduction** — quantified hours saved.
4. **24/7 operation** — agents don't sleep.

### 4.4 Proof inventory (already built — use as products + case studies)
- **Content Marketing Agent** — generates complete content including images.
- **SEO Audit Agent** — automated site audits.
- **B2C Chatbot** — customer-facing conversational agent.
- **Production-ready Developer Agent** — ships usable code.

### 4.5 Offer ladder
- **Entry (hero CTA):** Free **Demo / POC** — low-risk first step.
- **Engagement:** **Scoped per project** (no public price list; show *how* scoping works + "what a strong engagement includes").

---

## 5. Scope (MVP = 2 sprints)

### 5.1 In scope
- Pages: Home, Services, 2 priority service landing pages (AI Agents, Chatbots), Products (4 productized agents), Work/Case Studies (hub + ≥2 detail), About, Process/How-we-work, Pricing/Engagement, Blog/Resources (index + post template + ≥3 posts), Contact/Book, Legal/Trust pages.
- **Signature interactive: n8n-style workflow visualizer** (curated scenarios, animated, with human-in-the-loop node).
- **AI chatbot concierge** (site assistant powered by Claude; can answer questions and route to demo booking).
- Light/dark **toggle**, bento grids, scroll-triggered reveals, micro-interactions.
- Lead capture (short form) + calendar booking embed.
- Analytics + event tracking; GEO/SEO foundations (schema, `llms.txt`, sitemap, robots).
- Responsive, performant, accessible.

### 5.2 Out of scope (phase 2+)
- Editable/savable workflows, user accounts, gated content library, multi-language, A/B testing platform (manual variants only at launch), advanced personalization.

---

## 6. Information Architecture (Sitemap)

```
/                         Home
/services                 Services overview
/services/ai-agents       Priority landing page (HERO offer #1)
/services/chatbots        Priority landing page (HERO offer #2)
/services/consulting      AI consulting & growth
/services/automations     AI automations
/services/integrations    AI integrations
/services/web-development  Website development
/products                 Products overview (4 agents)
/products/content-agent
/products/seo-audit-agent
/products/chatbot
/products/developer-agent
/work                     Case studies hub
/work/[slug]              Case study detail (x2+)
/process                  How we work
/pricing                  Engagement models / scoping
/about                    Story, founder, values, human-in-the-loop philosophy
/blog                     Resources index
/blog/[slug]              Post template
/demo                     Book free demo / POC (calendar + form)
/contact                  Contact
/privacy /terms /ai-data  Legal + Data & AI-use statement
/llms.txt /sitemap.xml /robots.txt   (technical)
```

Top nav: **Services · Products · Work · Pricing · About · [Book Free Demo]** (primary CTA button). Theme toggle in nav.

---

## 7. Signature Feature — Workflow Visualizer (n8n-style)

The centerpiece and the strongest proof element. It makes "human-in-the-loop, 24/7, time saved" *visible*.

### 7.1 Concept
An interactive canvas (like n8n) showing an AI-agent workflow as connected nodes. The visitor picks a scenario; the workflow **animates execution** node-by-node, pausing at a highlighted **human-in-the-loop approval node**, then completing — with a running "time saved" counter.

### 7.2 Scenarios (curated, MVP = 3, mapped to products)
1. **Content marketing agent** — Trigger (topic/brief) → Research → Draft → Generate images → **Human approval** → Publish/schedule. Output: "Blog post + images in ~6 min vs ~4 hrs."
2. **SEO audit agent** — Trigger (URL) → Crawl → Analyze → Prioritize fixes → **Human review** → Report.
3. **Support chatbot** — Incoming message → Classify intent → Retrieve answer → Draft reply → **Escalate-to-human if low confidence** → Send.

### 7.3 Interactions
- Scenario selector (tabs/pills).
- "Run" button triggers staged animation (nodes light up sequentially; edges animate flow).
- Human-in-the-loop node is visually distinct (e.g., accent color + person icon) and pauses with a "Approve / Edit" affordance.
- Live "time saved" + "runs 24/7" indicators.
- Hover a node → short tooltip explaining the step.
- Mobile: vertical stacked flow with the same staged reveal.

### 7.4 Tech
- **React Flow (`@xyflow/react`, MIT)** for nodes/edges/canvas.
- Animation via CSS/Framer Motion; staged sequencing in component state.
- **No live AI calls required** for MVP — workflows are pre-defined data (JSON) so it's fast, free to run, and reliable. (Optional phase 2: wire a node to a real Claude call.)
- Data model: `Scenario { id, title, productLink, nodes[], edges[], timeSaved, steps[] }`.

### 7.5 Acceptance criteria
- Loads without blocking LCP (lazy-load below hero).
- Runs smoothly at 60fps on mid-range mobile.
- Keyboard accessible; respects `prefers-reduced-motion` (instant state, no animation).
- At least 3 scenarios, each linking to its product page + demo CTA.

---

## 8. AI Chatbot Concierge

A live chatbot on the site = direct proof of the chatbot service.

- **Role:** Answer visitor questions about Stratos (services, products, process), qualify intent, and route to **Book Free Demo**. Friendly, concise, on-brand.
- **Powered by:** Claude (Anthropic API) via the Python backend (key never exposed to client). Hermes optionally as fallback/cost-tier via OpenRouter/Together.
- **Grounding:** System prompt + a small curated knowledge base (services, products, FAQ, pricing logic) so answers are accurate and on-message. No hallucinated claims/metrics.
- **Guardrails:** Refuses out-of-scope tasks; never quotes prices beyond "scoped per project"; always offers the demo CTA; logs conversations (with consent) for lead insight.
- **UI:** Launcher bubble bottom-right; expandable panel; suggested prompts ("How would an agent fit my workflow?", "Show me the content agent").
- **Acceptance:** <2.5s first token; graceful fallback message if API errors; mobile-friendly; consent-aware.

---

## 9. Page Specs (functional)

> Every page: SEO title/meta, OG/Twitter cards, JSON-LD schema, one primary CTA, mobile-first, dark/light aware.

### 9.1 Home
Sections in order:
1. **Hero** — outcome headline + subhead + **[Book Free Demo]** (primary) and **[See it work]** (scrolls to visualizer). Trust strip: "Powered by Claude & Hermes" + product/result chips.
2. **Workflow visualizer** (§7).
3. **Problem → outcome** — repetitive work vs hours saved, 24/7, human control.
4. **Services bento grid** — AI Agents & Chatbots emphasized; other 4 as smaller cells.
5. **Products band** — 4 built agents as cards (proof you ship).
6. **Proof** — metrics + testimonial(s) placed directly above a CTA. *(If testimonials don't exist yet, use POC/result metrics + founder credibility; see §16 open items.)*
7. **How we work** — 4-step process; de-risks engagement.
8. **Featured case study** — one numbers-first story.
9. **Integrations/tech credibility** — tools, models, stack.
10. **Pricing preview** — "scoped per project" + what's included; CTA.
11. **FAQ** (schema) — objections + AI-search fuel.
12. **Chatbot concierge** (persistent) + **final CTA + booking**.
13. **Footer** — nav, contact, legal/trust, newsletter (secondary lead path).

### 9.2 Service pages (AI Agents, Chatbots = priority; others lighter)
Pattern: hero (use-case headline) → who it's for → what we build → workflow visualizer scenario embed → relevant product example → process → mini-FAQ → CTA. AI Agents & Chatbots get full treatment; consulting/automations/integrations/web-dev can be lighter at launch.

### 9.3 Products (4)
Overview grid + a detail page each: what it does, who it's for, inputs/outputs, a short demo/GIF/screens, time saved, "want this customized?" → demo CTA. The four: **Content Marketing Agent, SEO Audit Agent, Chatbot, Developer Agent.**

### 9.4 Work / Case studies
Hub (card layout) + detail template: context → challenge → what Stratos built → **quantified result (metric, before/after, timeframe)** → tech/integrations → CTA. Minimum 2 at launch (POCs acceptable, clearly labeled).

### 9.5 Process
4–5 steps: Discover → Scope POC → Build (human-in-the-loop designed in) → Integrate → Optimize. Reassures both audiences; transparency is a known trust driver.

### 9.6 Pricing / Engagement
No price list. Explain **scoped-per-project**, what a strong engagement includes, and the **free POC** entry. Pre-qualifies leads and builds trust.

### 9.7 About
Founder story (full-stack/MERN background → AI agents), philosophy (human-in-the-loop, custom-not-cookie-cutter), values, and the human reassurance AI buyers want.

### 9.8 Blog/Resources
Index + post template. Launch with ≥3 GEO-shaped posts (answer-style, FAQ-rich) targeting bottom-funnel queries (see §11). This is the AI-search engine.

### 9.9 Demo/Contact
Calendar embed + short form (Name, Work email, Company, Role, "what would you automate?"). Confirmation page with a next step. Form posts to backend → store + notify.

---

## 10. Design System & UX Requirements

### 10.1 Visual direction
- **Theme:** Light/dark **toggle** (persist via cookie/localStorage-free state on first paint to avoid flash; respect `prefers-color-scheme`). Dark-first aesthetic suits AI positioning.
- **Layout:** **Bento grids** for services/products/results.
- **Motion:** **Scroll-triggered reveals** + **micro-interactions** (hover, button states, node animations). All lightweight; honor `prefers-reduced-motion`.
- **Typography:** Expressive, oversized display headings + highly readable body. One display + one text family (variable fonts for performance).
- **Imagery:** Real product UI, workflow diagrams, custom illustration — **no generic stock**.
- **Avoid:** Heavy 3D/WebGL, gimmicky kinetic typography (performance cost > value).

### 10.2 Brand (to define — no assets exist yet)
- Name: **Stratos**. Needs: logo/wordmark, color tokens, type scale, spacing scale, icon set.
- Suggested palette direction (decide in design phase): deep neutral dark base + one electric accent (e.g., violet/cyan) for CTAs and the human-in-the-loop node; ensure WCAG AA contrast in both themes.
- Deliver a **design-token file** (colors, type, spacing, radius, shadow) consumed by the frontend.

### 10.3 Components (build as a small library)
Nav + theme toggle, button (primary/secondary), bento card, stat/metric, testimonial card, logo strip, workflow canvas, chatbot launcher/panel, form fields, FAQ accordion, footer, blog card, case-study card.

### 10.4 Accessibility
WCAG 2.1 AA: semantic HTML, keyboard nav, focus states, alt text, color contrast, reduced-motion support, accessible forms.

---

## 11. AI Search (GEO/AEO) + SEO Requirements

- **Crawling:** `robots.txt` allows GPTBot, PerplexityBot, Google; submit sitemap to **Bing Webmaster Tools** (ChatGPT eligibility) and verify **Brave** (Claude visibility).
- **`llms.txt`** at root listing priority pages.
- **JSON-LD schema:** Organization, Service (per service), Product (per agent), FAQPage, Article/BlogPosting, BreadcrumbList.
- **Content shape:** clear definitions, FAQs, bullet/step formats AI can lift; original insight/data.
- **Target queries (bottom-funnel):** "custom AI agent for marketing teams," "AI chatbot agency," "how much does a custom AI agent cost," "AI workflow automation with human in the loop," "content marketing AI agent."
- **Authority:** founder participation on LinkedIn/Reddit/relevant forums (off-site, ongoing).
- **Measure:** AI referral traffic in GA4; periodic citation checks across ChatGPT/Perplexity/AI Overviews.
- SEO basics: unique titles/meta, canonical tags, image optimization, internal linking, fast pages.

---

## 12. Technical Architecture

### 12.1 Stack (per your preference)
- **Frontend:** **React** (Vite or Next.js). *Recommendation: Next.js (App Router)* for SSR/SSG → better SEO/GEO + performance. Tailwind CSS for styling/tokens; Framer Motion for animation; `@xyflow/react` for the visualizer.
- **Backend:** **Python — FastAPI**. Serves: chatbot proxy, lead-form intake, (optional) visualizer config, contact/notify.
- **AI layer:** **Claude** via Anthropic API (concierge + any live AI). **Hermes** via OpenRouter/Together (optional cost-tier/fallback). Keys server-side only.
- **DB (lightweight):** SQLite (MVP) or Postgres (Supabase free tier) for leads + chatbot logs.
- **Email/notify:** transactional email (e.g., Resend/SES free tier) or Slack webhook on new lead.

### 12.2 Hosting / deploy (basic budget, **.sbs** domain)
- **Frontend:** Vercel or Netlify (free/low tier; global CDN; fast).
- **Backend (FastAPI):** Railway / Render / Fly.io (free/low tier).
- **Domain:** point your **.sbs** domain; enable HTTPS.
- **Note:** Self-hosting Hermes needs a GPU (not "basic budget") — use a **hosted inference API** instead. Anthropic + OpenRouter are **mandatory API costs** (pay-per-use, small at launch volume).

### 12.3 Key endpoints (FastAPI)
| Endpoint | Method | Purpose |
|---|---|---|
| `/api/chat` | POST | Proxy to Claude; system prompt + KB grounding; returns reply |
| `/api/lead` | POST | Validate + store lead; trigger notify |
| `/api/health` | GET | Uptime check |
| `/api/scenarios` | GET | (Optional) serve visualizer scenario JSON |

### 12.4 Data models (MVP)
- `Lead { id, name, work_email, company, role, message, source_page, created_at }`
- `ChatLog { id, session_id, messages[], consent, created_at }`

### 12.5 Security & privacy
- API keys server-side only; never in client bundle.
- HTTPS everywhere; input validation; rate-limit `/api/chat` and `/api/lead`.
- Consent for chatbot logging; privacy-compliant analytics; **Data & AI-use statement** page describing how data/AI are handled (important for AI buyers).
- No collection of sensitive financial/ID data.

---

## 13. Analytics & Tracking

- **GA4** (free) + optional **PostHog** (free tier) for product analytics/funnels.
- **Events:** page_view, cta_click (which CTA), demo_form_start, demo_form_submit, chatbot_open, chatbot_message, visualizer_run (which scenario), visualizer_complete, scroll_depth, outbound_click.
- **Conversions:** demo_form_submit + booking_completed (from calendar).
- Heatmap optional (Microsoft Clarity, free).

---

## 14. Non-Functional Requirements

- **Performance:** LCP < 2.0s; Lighthouse mobile ≥ 90; lazy-load visualizer & chatbot; optimize/compress images; minimal JS on first paint.
- **Reliability:** Chatbot/API errors fail gracefully with a fallback message + CTA.
- **Accessibility:** WCAG 2.1 AA.
- **Responsive:** mobile-first; verified on common breakpoints.
- **Browser support:** current evergreen browsers.
- **SEO/GEO:** as §11.

---

## 15. Content Requirements (who provides what)

| Content | Owner | Notes |
|---|---|---|
| All page copy | Founder + Claude-assisted | Outcome-led, dual-audience |
| Product descriptions (4) | Founder | Inputs/outputs, time saved |
| Case studies (≥2) | Founder | Quantified; POCs labeled as such |
| Workflow scenario data (3) | Founder | Steps, time-saved figures |
| Chatbot knowledge base + system prompt | Founder | Accurate, no invented metrics |
| Blog posts (≥3) | Founder + Claude-assisted | GEO-shaped, FAQ-rich |
| Logos/testimonials | Founder | Use what exists; otherwise metrics + founder credibility |
| Brand assets (logo, tokens) | Design phase | None exist yet |

---

## 16. Sprint Plan (2 sprints)

### Sprint 1 — Foundation, design system, core pages
- Brand/design tokens (logo/wordmark, color, type, spacing) + dark/light theming.
- Next.js + Tailwind setup; component library; nav/footer; theme toggle.
- Home (all sections, static), Services overview + **AI Agents** + **Chatbots** pages, Products overview + 4 detail pages.
- **Workflow visualizer** (React Flow, 3 scenarios, animation, reduced-motion).
- FastAPI skeleton + `/api/health`, `/api/lead`; lead form + DB + notify.
- SEO/GEO foundations: schema, sitemap, robots, `llms.txt`, meta/OG.
- Deploy to staging on .sbs.

### Sprint 2 — AI concierge, content, polish, launch
- **Chatbot concierge** end-to-end (`/api/chat` + Claude + KB + UI + guardrails + Hermes fallback optional).
- Case studies (≥2), Process, Pricing, About, Blog (index + template + ≥3 posts), Demo/Contact + calendar embed.
- Analytics + full event tracking; consent + privacy + Data/AI-use page.
- Micro-interactions, scroll reveals, accessibility pass, performance pass (Lighthouse ≥90), cross-device QA.
- Submit to Bing/Brave; launch on .sbs; set up citation/AI-referral baseline.

*Buffer reminder:* if time is tight, lighten consulting/automations/integrations/web-dev service pages and trim blog to 3 posts — keep Home, AI Agents, Chatbots, Products, visualizer, chatbot, and demo flow non-negotiable.

---

## 17. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Visualizer scope creep (drag-drop editor) | MVP = curated animated scenarios; editor deferred to phase 2 |
| AI API cost overruns | Rate-limit; short context; cache KB; Claude for quality, Hermes tier for cost; monitor usage |
| Thin proof (few testimonials) | Lead with quantified POC results + founder credibility; label POCs honestly |
| Performance hit from motion/visualizer | Lazy-load, `prefers-reduced-motion`, avoid 3D/WebGL, optimize assets |
| Chatbot hallucinating claims/prices | Strict system prompt, KB grounding, guardrails, "scoped per project" only |
| Brand assets don't exist yet | Allocate design-token/logo work to start of Sprint 1 |
| 2-sprint timeline overrun | Defined buffer/de-scope list above; non-negotiables protected |

---

## 18. Dependencies & Decisions Needed Before Build

1. **Brand:** logo/wordmark + color/type direction (design phase, Sprint 1 start).
2. **Accounts to create:** Anthropic API, OpenRouter/Together (Hermes), Vercel/Netlify, Railway/Render, GA4, calendar (Cal.com free or Calendly), email/Slack notify, Bing & Brave webmaster. *(You currently have none — these are setup tasks.)*
3. **Confirm framework:** Next.js (recommended for SEO/GEO) vs plain React+Vite.
4. **Confirm DB:** SQLite (simplest) vs Supabase Postgres (free, scalable).
5. **Case-study/testimonial inputs** from your built products.
6. **Time-saved figures** for the 3 visualizer scenarios.

---

## 19. Definition of Done (MVP)

- All §6 pages live on .sbs over HTTPS, responsive, dark/light.
- Workflow visualizer + chatbot concierge functional and accessible.
- Demo form + calendar booking working end-to-end with notifications.
- Schema, `llms.txt`, sitemap, robots present; submitted to Bing/Brave.
- Lighthouse mobile ≥ 90; Core Web Vitals green; WCAG AA pass.
- Analytics + events firing; conversion tracking verified.
- Legal + Data/AI-use pages published.

---

### Appendix A — Products → Site mapping
| Built product | Product page | Visualizer scenario | Service page tie-in |
|---|---|---|---|
| Content Marketing Agent | /products/content-agent | Scenario 1 | /services/ai-agents |
| SEO Audit Agent | /products/seo-audit-agent | Scenario 2 | /services/ai-agents |
| B2C Chatbot | /products/chatbot | Scenario 3 | /services/chatbots |
| Developer Agent | /products/developer-agent | (phase 2) | /services/web-development |

### Appendix B — API cost notes (basic budget)
- **Mandatory:** Anthropic (Claude) for concierge — pay-per-use; low at launch traffic. Keep prompts short, cache KB.
- **Optional:** Hermes via OpenRouter/Together as cheaper fallback tier.
- **Free/low tiers cover:** hosting (Vercel + Railway), DB (Supabase), analytics (GA4/PostHog/Clarity), calendar (Cal.com), email (Resend/SES).
- Visualizer uses **no** AI calls in MVP → zero runtime AI cost there.