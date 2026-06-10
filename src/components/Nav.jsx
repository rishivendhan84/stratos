import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTheme } from '../theme.jsx';
import { EASE } from './Motion.jsx';
import BrandMark from './BrandMark.jsx';

const LINKS = [
  { to: '/services', label: 'Services' },
  { to: '/products', label: 'Products' },
  { to: '/work', label: 'Work' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
];

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
  </svg>
);

export default function Nav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={'nav' + (scrolled ? ' scrolled' : '')}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
    >
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Stratos home" onClick={() => setOpen(false)}>
          <BrandMark />
          Stratos
        </Link>
        <nav className={'nav-links' + (open ? ' open' : '')}>
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-right">
          <motion.button
            className="theme-btn"
            onClick={toggle}
            aria-label="Toggle theme"
            title="Toggle light / dark"
            whileHover={{ rotate: 18, scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </motion.button>
          <Link to="/contact" className="btn btn-primary nav-cta">
            Book Free Demo
          </Link>
          <motion.button
            className="burger"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: open ? 90 : 0 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
