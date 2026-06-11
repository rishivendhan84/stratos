import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { GREETING, SUGGESTIONS } from '../lib/conciergePrompt.js';
import { sendConcierge, conciergeIsLive, CONFIG_MISSING } from '../lib/concierge.js';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Scripted fallback ──
   Used only when the chat proxy is unconfigured or a request fails, so the
   widget is never dead. Returns HTML; a [[BOOK]] token becomes a clickable link. */
const BOOK = '<a href="/contact" data-book>book a free demo / POC</a>';

function fallbackReply(q) {
  const m = q.toLowerCase();
  if (/(price|cost|much|budget|pricing|quote)/.test(m))
    return 'Engagements are <b>scoped per project</b> — there\'s no fixed price list, because the cost depends on your workflow and integrations. Every project starts with a <b>free demo / POC</b> so you can see the value first. Want to ' + BOOK + '?';
  if (/(human|loop|control|approve|oversight|trust|safe|risk)/.test(m))
    return 'That\'s the core idea: the agent runs the workflow automatically but <b>pauses for a human</b> to review, edit or approve at the moments that matter. The visualizer on the home page shows exactly where that pause lands. Want me to help you ' + BOOK + '?';
  if (/(content|blog|writing|copy|article|marketing)/.test(m))
    return 'Our <b>Content Marketing Agent</b> takes a brief, researches, drafts the copy and generates on-brand images — then pauses for your approval before publishing. In our POC that turned a ~4-hour task into ~6 minutes. Shall we ' + BOOK + ' to tailor one to you?';
  if (/(seo|audit|crawl|ranking|search)/.test(m))
    return 'The <b>SEO Audit Agent</b> crawls a site, analyzes technical &amp; on-page signals, prioritizes fixes by impact, and (after a human review) delivers an action plan — collapsing days of manual work into minutes. Want to ' + BOOK + '?';
  if (/(chatbot|support|customer|chat|service)/.test(m))
    return 'We build customer-facing <b>chatbots</b> that answer from your knowledge base and <b>escalate to a human when confidence is low</b> — so you get instant 24/7 replies without robotic guesses. This concierge is a small taste of it. Care to ' + BOOK + '?';
  if (/(dev|code|developer|build|app|website)/.test(m))
    return 'Two things here: our <b>Developer Agent</b> ships production-ready code, and we also do <b>web development</b> — this very site is an example. Want to ' + BOOK + ' to talk through a build?';
  if (/(demo|book|call|meeting|start|talk|contact|poc)/.test(m))
    return 'Great — the free demo / POC is the best first step: a real agent running on a slice of your workflow, no commitment. Tap here to ' + BOOK + ' and tell us what you\'d automate.';
  if (/(workflow|fit|automate|process|use case|help)/.test(m))
    return 'Tell me the task you keep redoing — content production, support triage, recurring audits, data entry — and I\'ll tell you how an agent would run it with you approving the key step. Or just ' + BOOK + ' and we\'ll map it together.';
  if (/(claude|model|tech|stack|api)/.test(m))
    return 'We build on <b>Claude</b> (Anthropic) and supporting models, and integrate into your existing stack with human-in-the-loop approval nodes built in. Want to ' + BOOK + ' to discuss your stack?';
  if (/(hi|hello|hey|yo)\b/.test(m))
    return 'Hey! I can explain our AI agents, chatbots and pricing, or get you set up with a free demo. What would help most?';
  return 'Good question. Stratos builds <b>custom AI agents and chatbots</b> that automate workflows 24/7 with a human in the loop. I can go deeper on our agents, chatbots, process or pricing — or you can ' + BOOK + ' and we\'ll map your specific case.';
}

/* ── Rendering helpers ──
   Live replies come back as plain text, so escape HTML, keep line breaks, and
   linkify booking mentions + the /demo and /contact paths into a clickable CTA. */
function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderLiveText(text) {
  let html = escapeHtml(text).replace(/\n/g, '<br>');
  // "[Book Free Demo / POC]" style markers from the prompt → real link.
  html = html.replace(/\[([^\]]*(?:demo|poc)[^\]]*)\]/gi, '<a href="/contact" data-book>$1</a>');
  // Bare /demo or /contact path references → link.
  html = html.replace(/(^|[\s(])\/(demo|contact)\b/gi, '$1<a href="/contact" data-book>/$2</a>');
  return html;
}

// Strip tags from a scripted (HTML) reply so it can join the plain-text
// history sent to the model.
function htmlToText(html) {
  const el = document.createElement('div');
  el.innerHTML = html;
  return el.textContent || '';
}

export default function ChatbotConcierge() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [live, setLive] = useState(null); // null = unknown until first open
  const [messages, setMessages] = useState([]); // {who:'bot'|'me', html, text}
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);
  const abortRef = useRef(null);
  const liveRef = useRef(live);
  liveRef.current = live;

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      abortRef.current?.abort();
    },
    []
  );

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  // Scripted fallback keeps the human-like typing delay; live mode shows the
  // indicator until the real reply arrives.
  const botSay = (html, text) => {
    setTyping(true);
    const delay = reduce() ? 60 : Math.min(900, 500 + html.length * 4);
    const t = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { who: 'bot', html, text: text ?? html }]);
    }, delay);
    timers.current.push(t);
  };

  const openPanel = () => {
    setOpen(true);
    if (!started) {
      setStarted(true);
      botSay(escapeHtml(GREETING), GREETING);
      // Ask the proxy whether a live model is configured (sets the status
      // label and skips doomed requests when it isn't).
      conciergeIsLive().then(setLive);
    }
    const t = setTimeout(() => inputRef.current?.focus(), 300);
    timers.current.push(t);
  };

  const closePanel = () => setOpen(false);

  // Build the chat history from rendered messages + the new turn. The proxy
  // adds the system prompt server-side; the first message must be the user's.
  const buildHistory = (priorMessages, userText) => {
    const history = priorMessages
      .filter((m) => m.text)
      .map((m) => ({ role: m.who === 'me' ? 'user' : 'assistant', content: m.text }));
    history.push({ role: 'user', content: userText });
    while (history.length && history[0].role !== 'user') history.shift();
    return history;
  };

  const handleUser = async (text) => {
    const v = text.trim();
    if (!v || busy) return;

    const priorMessages = messages;
    setMessages((m) => [...m, { who: 'me', html: escapeHtml(v), text: v }]);

    if (liveRef.current === false) {
      const html = fallbackReply(v);
      botSay(html, htmlToText(html));
      return;
    }

    setBusy(true);
    setTyping(true);
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const reply = await sendConcierge(buildHistory(priorMessages, v), ctrl.signal);
      setTyping(false);
      setLive(true);
      setMessages((m) => [...m, { who: 'bot', html: renderLiveText(reply), text: reply }]);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      console.error('[concierge]', err);
      if (err?.code === CONFIG_MISSING) setLive(false);
      setTyping(false);
      // Never dead-end: drop to the scripted reply with a soft note.
      const html = fallbackReply(v);
      setMessages((m) => [...m, { who: 'bot', html, text: htmlToText(html) }]);
    } finally {
      setBusy(false);
    }
  };

  const onBodyClick = (e) => {
    const a = e.target.closest('a[data-book]');
    if (a) {
      e.preventDefault();
      closePanel();
      navigate('/contact');
    }
  };

  const send = () => {
    const v = input;
    setInput('');
    handleUser(v);
  };

  const statusLabel = live === false ? 'demo mode' : 'online';

  return (
    <>
      <motion.button
        className={'cc-launch' + (open ? ' open' : '')}
        aria-label="Open Stratos concierge"
        onClick={() => (open ? closePanel() : openPanel())}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.9 }}
        animate={{ scale: open ? 0.9 : 1 }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="cc-panel open"
            role="dialog"
            aria-label="Stratos concierge"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <div className="cc-head">
          <div className="av">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a4 4 0 0 1 4 4v1a4 4 0 0 1 0 8v1a4 4 0 0 1-8 0v-1a4 4 0 0 1 0-8V6a4 4 0 0 1 4-4z" />
            </svg>
          </div>
          <div>
            <div className="ti">Stratos concierge</div>
            <div className="st">{statusLabel}</div>
          </div>
          <button className="x" aria-label="Close" onClick={closePanel}>
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cc-body" ref={bodyRef} onClick={onBodyClick}>
          {messages.map((m, i) => (
            <div key={i} className={'msg ' + m.who} dangerouslySetInnerHTML={{ __html: m.html }} />
          ))}
          {typing && (
            <div className="msg bot">
              <div className="typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        <div className="cc-sugg">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => handleUser(s)} disabled={busy}>
              {s}
            </button>
          ))}
        </div>

        <div className="cc-input">
          <input
            ref={inputRef}
            value={input}
            placeholder="Ask about Stratos…"
            aria-label="Message"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send();
            }}
          />
          <button aria-label="Send" onClick={send} disabled={busy}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
          </button>
        </div>

            <div className="cc-demo-note">
              {live === false
                ? 'Demo mode · scripted answers'
                : 'AI concierge · responses may be imperfect'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
