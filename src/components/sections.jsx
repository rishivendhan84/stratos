import { Link } from 'react-router-dom';
import LeadForm from './LeadForm.jsx';
import { Reveal, StaggerGroup, MotionLink, CountUp, fadeUpItem, cardHover, cardTap } from './Motion.jsx';
import { motion } from 'motion/react';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ===================== SERVICES (BENTO) ===================== */
export function ServicesBento() {
  return (
    <StaggerGroup className="bento">
      <MotionLink to="/contact" className="cell feature" variants={fadeUpItem} whileHover={cardHover} whileTap={cardTap}>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1 0 8v1a4 4 0 0 1-8 0v-1a4 4 0 0 1 0-8V6a4 4 0 0 1 4-4z" />
            <path d="M12 7v10" />
          </svg>
        </div>
        <h3>AI Agents</h3>
        <p>
          Custom agents that run multi-step workflows end-to-end — research, drafting, analysis, action — pausing for
          your approval where it counts.
        </p>
        <span className="more">
          Explore AI agents <Arrow />
        </span>
      </MotionLink>
      <MotionLink to="/contact" className="cell feature warm" variants={fadeUpItem} whileHover={cardHover} whileTap={cardTap}>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 9h8M8 13h5" />
          </svg>
        </div>
        <h3>Chatbots</h3>
        <p>
          Customer-facing assistants that answer accurately from your knowledge base and escalate to a human the moment
          confidence drops.
        </p>
        <span className="more">
          Explore chatbots <Arrow />
        </span>
      </MotionLink>
      <motion.div className="cell" variants={fadeUpItem} whileHover={cardHover}>
        <span className="tag">Advisory</span>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3v3M5 8l2 2M19 8l-2 2M3 16h4M17 16h4" />
            <circle cx="12" cy="14" r="5" />
          </svg>
        </div>
        <h3>AI Consulting</h3>
        <p>Where AI fits, what it's worth, and how to roll it out.</p>
      </motion.div>
      <motion.div className="cell" variants={fadeUpItem} whileHover={cardHover}>
        <span className="tag">Ops</span>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 6h10M4 12h16M4 18h7" />
            <circle cx="18" cy="6" r="2" />
            <circle cx="14" cy="18" r="2" />
          </svg>
        </div>
        <h3>Automations</h3>
        <p>Connect the busywork between your existing tools.</p>
      </motion.div>
      <motion.div className="cell" variants={fadeUpItem} whileHover={cardHover}>
        <span className="tag">Connect</span>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 12a3 3 0 0 1 3-3h2a3 3 0 0 1 0 6h-1M15 12a3 3 0 0 1-3 3h-2a3 3 0 0 1 0-6h1" />
          </svg>
        </div>
        <h3>Integrations</h3>
        <p>Wire agents into your CRM, CMS, data and stack.</p>
      </motion.div>
      <motion.div className="cell" variants={fadeUpItem} whileHover={cardHover}>
        <span className="tag">Build</span>
        <div className="cic">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12" />
          </svg>
        </div>
        <h3>Web Development</h3>
        <p>Fast, modern React builds — like this one.</p>
      </motion.div>
    </StaggerGroup>
  );
}

/* ===================== PRODUCTS ===================== */
const PRODUCTS = [
  {
    title: 'Content Marketing Agent',
    body: <>Generates complete content — copy <em>and</em> on-brand images — from a brief.</>,
    saved: '~4 hrs → ~6 min',
    icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/>',
  },
  {
    title: 'SEO Audit Agent',
    body: 'Crawls, analyzes and prioritizes fixes into an actionable report.',
    saved: 'days → minutes',
    icon: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  },
  {
    title: 'B2C Chatbot',
    body: 'Customer-facing conversational agent with human escalation.',
    saved: 'instant replies, 24/7',
    icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  },
  {
    title: 'Developer Agent',
    body: 'Production-ready: ships usable, reviewable code.',
    saved: 'ships working code',
    icon: '<path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 6l-2 12"/>',
  },
];

export function ProductsGrid() {
  return (
    <StaggerGroup className="prod-grid">
      {PRODUCTS.map((p) => (
        <MotionLink
          key={p.title}
          to="/contact"
          className="prod"
          variants={fadeUpItem}
          whileHover={cardHover}
          whileTap={cardTap}
        >
          <span className="built">Built</span>
          <div className="pic">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              dangerouslySetInnerHTML={{ __html: p.icon }}
            />
          </div>
          <h3>{p.title}</h3>
          <p>{p.body}</p>
          <span className="saved">{p.saved}</span>
        </MotionLink>
      ))}
    </StaggerGroup>
  );
}

/* ===================== PROCESS ===================== */
const STEPS = [
  { t: 'Discover', s: 'We map the workflow and find where hours actually go.' },
  { t: 'Scope POC', s: 'We define a free proof-of-concept with a clear success metric.' },
  { t: 'Build', s: 'Agent built with approval & oversight nodes designed in.', cls: ' hil' },
  { t: 'Integrate', s: "Wired into your tools, data and team's daily flow." },
  { t: 'Optimize', s: 'We measure time saved and tune for reliability.' },
];

export function ProcessSteps() {
  return (
    <StaggerGroup className="steps">
      {STEPS.map((step) => (
        <motion.div key={step.t} className={'step' + (step.cls || '')} variants={fadeUpItem} whileHover={{ y: -4 }}>
          <div className="n" />
          <h3>{step.t}</h3>
          <p>{step.s}</p>
        </motion.div>
      ))}
    </StaggerGroup>
  );
}

/* ===================== STACK ===================== */
const STACK = [
  'Claude (Anthropic)',
  'Hermes',
  'React / Next.js',
  'FastAPI',
  'n8n-style orchestration',
  'Vector knowledge bases',
  'Your CRM / CMS',
  'Webhooks & APIs',
];
export function StackRow() {
  return (
    <StaggerGroup className="stack">
      {STACK.map((s) => (
        <motion.span className="s" key={s} variants={fadeUpItem} whileHover={{ y: -3 }}>
          <span className="d" />
          {s}
        </motion.span>
      ))}
    </StaggerGroup>
  );
}

/* ===================== CASE STUDY ===================== */
export function CaseStudy() {
  return (
    <Reveal className="case">
      <span className="label">Featured · Proof of Concept</span>
      <h3>A content agent that turned a half-day task into minutes.</h3>
      <p className="ctext">
        The challenge: producing publish-ready posts — research, draft and matching imagery — was eating roughly half a
        working day each. Stratos built a content marketing agent that researches, drafts and generates on-brand images,
        then pauses for a single human approval before publishing.
      </p>
      <div className="case-metrics">
        <div className="cm">
          <div className="v">~6 min</div>
          <div className="l">from brief to publish-ready, vs ~4 hrs before</div>
        </div>
        <div className="cm">
          <div className="v">1 step</div>
          <div className="l">human approval, kept on brand &amp; accuracy</div>
        </div>
        <div className="cm">
          <div className="v">images incl.</div>
          <div className="l">copy and visuals generated together</div>
        </div>
      </div>
    </Reveal>
  );
}

/* ===================== PROOF ===================== */
export function ProofSection() {
  return (
    <div className="proof">
      <StaggerGroup className="metrics">
        <motion.div className="metric" variants={fadeUpItem}>
          <CountUp as="div" className="m aqua" to={40} />
          <div className="ml">× faster content production in our content-agent POC</div>
        </motion.div>
        <motion.div className="metric" variants={fadeUpItem}>
          <CountUp as="div" className="m warm" to={24} />
          <div className="ml">/7 operation — agents run while you sleep</div>
        </motion.div>
        <motion.div className="metric" variants={fadeUpItem}>
          <CountUp as="div" className="m aqua" to={4} />
          <div className="ml">production agents already built &amp; shipped</div>
        </motion.div>
        <motion.div className="metric" variants={fadeUpItem}>
          <CountUp as="div" className="m warm" to={100} />
          <div className="ml">% human oversight on the decisions that matter</div>
        </motion.div>
      </StaggerGroup>
      <Reveal className="founder" delay={0.1}>
        <div className="q">
          "I build the agent <span>I'd trust to run my own work</span> — automated where it's safe, human-checked where
          it isn't."
        </div>
        <div className="who">
          <div className="av">S</div>
          <div>
            Founder, Stratos
            <small>Full-stack / MERN engineer building AI agents</small>
          </div>
        </div>
        <p style={{ color: 'var(--text-faint)', fontSize: '13px', fontFamily: 'var(--font-mono)' }}>
          Figures shown are from internal POCs and are labelled as such — no invented client metrics.
        </p>
      </Reveal>
    </div>
  );
}

/* ===================== PRICING ===================== */
export function PricingCards() {
  return (
    <StaggerGroup className="price-grid">
      <motion.div className="price-card" variants={fadeUpItem} whileHover={{ y: -6 }}>
        <div className="pt">Step one</div>
        <div className="pp free">Free Demo / POC</div>
        <div className="pd">A real agent running on a slice of your workflow — not slides.</div>
        <ul>
          <li><Check />Workflow discovery call</li>
          <li><Check />A working proof-of-concept</li>
          <li><Check />A clear time-saved estimate</li>
          <li><Check />No commitment, no card</li>
        </ul>
        <Link to="/contact" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
          Book the free POC
        </Link>
      </motion.div>
      <motion.div className="price-card hl" variants={fadeUpItem} whileHover={{ y: -6 }}>
        <div className="pt">Step two</div>
        <div className="pp">Scoped engagement</div>
        <div className="pd">A full custom build, priced to the workflow once the POC proves out.</div>
        <ul>
          <li><Check />Custom agent built around your process</li>
          <li><Check />Human-in-the-loop approval nodes</li>
          <li><Check />Integration into your existing stack</li>
          <li><Check />Optimization &amp; reliability tuning</li>
        </ul>
        <Link to="/contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          Talk through scope
        </Link>
      </motion.div>
    </StaggerGroup>
  );
}

/* ===================== FAQ ===================== */
const FAQS = [
  {
    q: 'How much does a custom AI agent cost?',
    a: 'Engagements are scoped per project rather than sold from a fixed price list — pricing depends on the workflow\'s complexity and the integrations involved. Every build starts with a free demo / POC, so you can see real value before any budget commitment.',
    open: true,
  },
  {
    q: 'What does "human in the loop" actually mean?',
    a: 'The agent runs the workflow automatically but pauses at the moments that matter — for a person to review, edit or approve before it continues. You keep control of quality, brand and risk while the agent handles the repetitive work around it. The visualizer on the home page shows exactly where that pause lands.',
  },
  {
    q: 'Will an agent fit my existing tools?',
    a: 'That\'s the integration step. Agents are wired into your CRM, CMS, data sources and the rest of your stack via APIs and webhooks, so the automation lives inside your real daily flow rather than as a separate tool to check.',
  },
  {
    q: 'How fast can you ship something real?',
    a: 'A working proof-of-concept typically lands in the first engagement — the goal is to put a real agent in front of you early, running on a slice of your actual workflow, rather than presenting concepts.',
  },
  {
    q: 'Is my data safe?',
    a: 'API keys stay server-side, traffic runs over HTTPS, and chatbot logging is consent-aware. A dedicated data & AI-use statement describes how data and models are handled — written with AI buyers\' due-diligence in mind.',
  },
];

export function FaqList() {
  return (
    <StaggerGroup className="faq">
      {FAQS.map((f) => (
        <motion.details className="qa" open={f.open} key={f.q} variants={fadeUpItem}>
          <summary>
            {f.q}
            <span className="pm">
              <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="ans">{f.a}</div>
        </motion.details>
      ))}
    </StaggerGroup>
  );
}

/* ===================== CTA + FORM ===================== */
export function CtaForm() {
  return (
    <Reveal className="cta-final">
      <div>
        <span className="kicker">Book a free demo / POC</span>
        <h2 style={{ marginTop: '14px' }}>
          Let's automate the work<br />you keep redoing.
        </h2>
        <p className="lead">
          Tell us what you'd automate. We'll come back with a plan — and, in the free POC, a real agent running on a
          slice of it.
        </p>
        <div className="cta-list">
          <div className="li"><Check />Free, no commitment, no card required</div>
          <div className="li"><Check />A working proof-of-concept, not slides</div>
          <div className="li"><Check />A clear estimate of hours saved</div>
        </div>
      </div>
      <LeadForm />
    </Reveal>
  );
}
