import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import WorkflowVisualizer from '../components/WorkflowVisualizer.jsx';
import { ProofSection, CtaForm } from '../components/sections.jsx';
import { Reveal, StaggerGroup, fadeUpItem } from '../components/Motion.jsx';

export default function Home() {
  return (
    <div className="page">
      {/* ===================== HERO ===================== */}
      <section className="hero">
        <div className="wrap hero-grid">
          <StaggerGroup amount={0}>
            <motion.span className="kicker" variants={fadeUpItem}>
              AI agency · custom agents &amp; chatbots
            </motion.span>
            <motion.h1 variants={fadeUpItem}>
              Your workflows, <span className="machine">automated.</span>
              <br />
              Your judgment, <span className="human">preserved.</span>
            </motion.h1>
            <motion.p className="lead" variants={fadeUpItem}>
              Stratos builds custom AI agents and chatbots that run your work <strong>24/7</strong> — with a human in
              the loop exactly where it matters. Significant time back, full control kept.
            </motion.p>
            <motion.div className="hero-cta" variants={fadeUpItem}>
              <Link to="/contact" className="btn btn-primary">
                Book Free Demo / POC
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a href="#visualizer" className="btn btn-ghost">
                See it work
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </a>
            </motion.div>
            <motion.div className="trust" variants={fadeUpItem}>
              <span className="powered">
                Powered by <b>Claude</b> &amp; <b>Hermes</b>
              </span>
              <div className="chips">
                <span className="chip"><span className="dot" />Content Agent</span>
                <span className="chip"><span className="dot" />SEO Audit Agent</span>
                <span className="chip"><span className="dot" />B2C Chatbot</span>
                <span className="chip"><span className="dot" />Developer Agent</span>
              </div>
            </motion.div>
          </StaggerGroup>
          <Reveal delay={0.2}>
            <div className="hero-viz" aria-hidden="true">
              <div className="ring" />
              <div className="ring r2" />
              <div className="ring r3" />
              <div className="pulse" />
              <div className="ring">
                <div className="core">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1 0 8v1a4 4 0 0 1-8 0v-1a4 4 0 0 1 0-8V6a4 4 0 0 1 4-4z" />
                    <path d="M12 7v10M8.5 9.5h7M8.5 14.5h7" />
                  </svg>
                </div>
              </div>
              <div className="sat s1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 7V5a1 1 0 0 1 1-1h2M20 7V5a1 1 0 0 0-1-1h-2M4 17v2a1 1 0 0 0 1 1h2M20 17v2a1 1 0 0 1-1 1h-2" />
                  <rect x="8" y="8" width="8" height="8" rx="1" />
                </svg>
              </div>
              <div className="sat s2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div className="sat human s3" title="Human-in-the-loop">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 20a7 7 0 0 1 14 0" />
                </svg>
              </div>
              <div className="sat s4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 7l9 6 9-6M3 7v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7M3 7l9-4 9 4" />
                </svg>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== WORKFLOW VISUALIZER ===================== */}
      <WorkflowVisualizer />

      {/* ===================== PROBLEM / OUTCOME ===================== */}
      <section className="section" id="why">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">The problem</span>
            <h2>Repetitive work is eating your week.</h2>
            <p className="lead">
              Marketing teams, agencies and product teams lose hours to manual, repeatable tasks. The fix isn't more
              headcount — it's a custom agent that runs the workflow, with you approving what matters.
            </p>
          </Reveal>
          <StaggerGroup className="stat-row">
            <motion.div className="stat" variants={fadeUpItem} whileHover={{ y: -4 }}>
              <div className="num">
                <span>~4 hrs</span>
              </div>
              <div className="lab">to produce one publish-ready blog post manually — vs minutes with a content agent.</div>
            </motion.div>
            <motion.div className="stat" variants={fadeUpItem} whileHover={{ y: -4 }}>
              <div className="num">
                24<span>/7</span>
              </div>
              <div className="lab">Agents don't sleep. Work continues overnight, across timezones, without burnout.</div>
            </motion.div>
            <motion.div className="stat" variants={fadeUpItem} whileHover={{ y: -4 }}>
              <div className="num">
                100<span>%</span>
              </div>
              <div className="lab">Human oversight kept on the decisions that carry quality, brand or compliance risk.</div>
            </motion.div>
          </StaggerGroup>
        </div>
      </section>

      {/* ===================== PROOF ===================== */}
      <section className="section" id="proof">
        <div className="wrap">
          <ProofSection />
        </div>
      </section>

      {/* ===================== FINAL CTA + FORM ===================== */}
      <section className="section" id="demo">
        <div className="wrap">
          <CtaForm />
        </div>
      </section>
    </div>
  );
}
