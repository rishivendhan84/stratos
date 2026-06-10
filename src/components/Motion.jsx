import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, animate, useInView } from 'motion/react';

/* Shared motion primitives — the single source of truth for the site's
   animation language. Replaces the old CSS `[data-reveal]` + IntersectionObserver
   reveal system with Motion-driven, spring-based reveals.
   Reduced-motion is handled globally via <MotionConfig reducedMotion="user"> in main.jsx. */

export const EASE = [0.22, 1, 0.36, 1];

/** A react-router Link that can accept motion props (whileHover, variants, …). */
export const MotionLink = motion.create(Link);

/* ---- variants for staggered groups (grids, lists) ---- */
export const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.04 },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 110, damping: 18, mass: 0.9 },
  },
};

/** Lift used on interactive cards (replaces the old CSS :hover transform). */
export const cardHover = { y: -6, scale: 1.015, transition: { type: 'spring', stiffness: 300, damping: 20 } };
export const cardTap = { scale: 0.985 };

/**
 * Reveal-on-scroll wrapper. Drop-in replacement for `<div data-reveal>`.
 * `as` picks the rendered motion element; `delay` staggers manually-placed siblings.
 */
export function Reveal({ as = 'div', delay = 0, y = 32, amount = 0.2, scaleFrom = 0.97, className, style, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y, scale: scaleFrom }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount }}
      transition={{ type: 'spring', stiffness: 100, damping: 18, mass: 0.9, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Container that reveals its children with a natural stagger. */
export function StaggerGroup({ as = 'div', amount = 0.18, className, style, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      style={style}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Count-up number that animates when scrolled into view.
 * Motion-driven replacement for the old `[data-count]` IntersectionObserver counter.
 */
export function CountUp({ to, suffix = '', as = 'span', className, style }) {
  const Tag = motion[as] ?? motion.span;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {value}
      {suffix}
    </Tag>
  );
}
