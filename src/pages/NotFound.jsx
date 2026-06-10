import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { StaggerGroup, fadeUpItem } from '../components/Motion.jsx';

export default function NotFound() {
  return (
    <div className="page">
      <section className="page-hero">
        <StaggerGroup className="wrap" amount={0} style={{ textAlign: 'center', padding: '60px 0' }}>
          <motion.span className="kicker" variants={fadeUpItem} style={{ justifyContent: 'center' }}>
            404
          </motion.span>
          <motion.h2 variants={fadeUpItem} style={{ margin: '16px 0' }}>
            This page wandered off.
          </motion.h2>
          <motion.p className="lead" variants={fadeUpItem} style={{ margin: '0 auto 28px' }}>
            The link you followed doesn't exist — but the agents are still running 24/7.
          </motion.p>
          <motion.div variants={fadeUpItem}>
            <Link to="/" className="btn btn-primary">
              Back home
            </Link>
          </motion.div>
        </StaggerGroup>
      </section>
    </div>
  );
}
