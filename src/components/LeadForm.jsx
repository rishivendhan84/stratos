import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LeadForm() {
  const [ok, setOk] = useState(false);
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      if (!name) nameRef.current.focus();
      else emailRef.current.focus();
      return;
    }
    /* PRODUCTION: replace with —
       fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},
         body:JSON.stringify(Object.fromEntries(new FormData(e.target)))}); */
    setOk(true);
  };

  return (
    <div className="form">
      <form onSubmit={onSubmit} noValidate>
        <div className="row">
          <div className="field">
            <label htmlFor="f-name">Name</label>
            <input id="f-name" name="name" ref={nameRef} required placeholder="Jane Doe" />
          </div>
          <div className="field">
            <label htmlFor="f-email">Work email</label>
            <input id="f-email" name="email" type="email" ref={emailRef} required placeholder="jane@company.com" />
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="f-company">Company</label>
            <input id="f-company" name="company" placeholder="Acme Inc." />
          </div>
          <div className="field">
            <label htmlFor="f-role">Role</label>
            <select id="f-role" name="role" defaultValue="">
              <option value="">Select…</option>
              <option>Marketing Manager</option>
              <option>Business Owner / Founder</option>
              <option>Product Manager</option>
              <option>Agency Lead</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-msg">What would you automate?</label>
          <textarea
            id="f-msg"
            name="message"
            placeholder="e.g. weekly blog production, support triage, recurring SEO audits…"
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Request my free demo
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <p className="priv">We'll only use this to reach out about your demo. No spam.</p>
      </form>
      <AnimatePresence>
        {ok && (
          <motion.div
            className="form-ok show"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <motion.div
              className="ico"
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </motion.div>
            <h3>Request received.</h3>
            <p>Thanks — we'll be in touch shortly to schedule your free demo / POC.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
