import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { StaggerGroup, fadeUpItem } from './Motion.jsx';
import BrandMark from './BrandMark.jsx';

export default function Footer() {
  const [joinLabel, setJoinLabel] = useState('Join');

  const onNews = (e) => {
    e.preventDefault();
    setJoinLabel('✓');
    setTimeout(() => setJoinLabel('Join'), 1800);
  };

  return (
    <footer>
      <div className="wrap">
        <StaggerGroup className="foot-grid" amount={0.3}>
          <motion.div className="foot-brand" variants={fadeUpItem}>
            <Link to="/" className="brand">
              <BrandMark />
              Stratos
            </Link>
            <p>Custom AI agents that run your workflows 24/7 — with a human in the loop where it matters.</p>
          </motion.div>
          <motion.div className="foot-col" variants={fadeUpItem}>
            <h4>Services</h4>
            <Link to="/services">AI Agents</Link>
            <Link to="/services">Chatbots</Link>
            <Link to="/services">Automations</Link>
            <Link to="/services">Integrations</Link>
            <Link to="/services">Web Development</Link>
          </motion.div>
          <motion.div className="foot-col" variants={fadeUpItem}>
            <h4>Company</h4>
            <Link to="/products">Products</Link>
            <Link to="/work">Work</Link>
            <Link to="/services">Process</Link>
            <Link to="/about">About</Link>
            <Link to="/pricing">Pricing</Link>
          </motion.div>
          <motion.div className="foot-col" variants={fadeUpItem}>
            <h4>Get started</h4>
            <Link to="/contact">Book a free demo</Link>
            <p style={{ color: 'var(--text-dim)', fontSize: '13px', margin: '10px 0 6px' }}>
              Updates on AI agents &amp; automation:
            </p>
            <form className="news" onSubmit={onNews}>
              <input type="email" placeholder="you@email.com" aria-label="Email" />
              <motion.button type="submit" whileTap={{ scale: 0.9 }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={joinLabel}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {joinLabel}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </StaggerGroup>
        <div className="foot-bottom">
          <span>© 2026 Stratos · stratos.sbs</span>
          <span>Privacy · Terms · Data &amp; AI Use</span>
        </div>
      </div>
    </footer>
  );
}
