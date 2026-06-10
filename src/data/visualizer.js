export const ICONS = {
  bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  chart: '<path d="M3 3v18h18M8 17V9M13 17V5M18 17v-6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-5 0V18a3 3 0 0 1-1-5.8 3 3 0 0 1 1-6.2A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5"/>',
  shield: '<path d="M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6z"/><path d="M9 12l2 2 4-4"/>',
};

export function iconSvg(name) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' +
    ICONS[name] +
    '</svg>'
  );
}

export const SCN = [
  {
    saved: 234,
    suffix: ' min',
    cl: '≈ 3 h 54 m saved per post · ~4 hrs manual → ~6 min',
    out: '<b>Blog post + images</b> ready in ~6 min vs ~4 hrs manual.',
    nodes: [
      { t: 'Brief in', s: 'topic + keywords', i: 'bolt', tip: 'A topic, keywords or a short brief kicks off the run.' },
      { t: 'Research', s: 'sources + outline', i: 'search', tip: 'The agent gathers sources and builds a structured outline.' },
      { t: 'Draft', s: 'long-form copy', i: 'doc', tip: 'Full draft written in your tone of voice.' },
      { t: 'Generate images', s: 'on-brand visuals', i: 'image', tip: 'Matching, on-brand imagery generated alongside the copy.' },
      { t: 'Human approval', s: 'review · edit · approve', i: 'person', human: true, tip: 'You review and approve before anything publishes — control stays here.' },
      { t: 'Publish', s: 'schedule + post', i: 'send', tip: 'Approved post is scheduled and published automatically.' },
    ],
  },
  {
    saved: 71,
    suffix: ' hrs',
    cl: '≈ 3 days → ~12 min per audit',
    out: '<b>Full audit + prioritized fixes</b> in ~12 min vs days of manual work.',
    nodes: [
      { t: 'URL in', s: 'site to audit', i: 'bolt', tip: 'Point the agent at a site or page set.' },
      { t: 'Crawl', s: 'pages + assets', i: 'search', tip: 'Pages, links and assets are crawled.' },
      { t: 'Analyze', s: 'tech + on-page', i: 'chart', tip: 'Technical and on-page signals analyzed.' },
      { t: 'Prioritize', s: 'impact ranking', i: 'list', tip: 'Issues ranked by likely impact.' },
      { t: 'Human review', s: 'validate fixes', i: 'person', human: true, tip: 'You validate the recommended fixes before the report ships.' },
      { t: 'Report', s: 'action plan', i: 'doc', tip: 'A clean, prioritized action plan is delivered.' },
    ],
  },
  {
    saved: 0,
    special247: true,
    cl: 'instant replies · humans handle only low-confidence cases',
    out: '<b>Instant answers, 24/7</b> — escalated to a human only when confidence is low.',
    nodes: [
      { t: 'Message in', s: 'customer query', i: 'chat', tip: 'A customer message arrives, any time of day.' },
      { t: 'Classify intent', s: 'route + tag', i: 'brain', tip: 'Intent is detected and routed.' },
      { t: 'Retrieve answer', s: 'from knowledge base', i: 'search', tip: 'Grounded answer pulled from your knowledge base.' },
      { t: 'Draft reply', s: 'on-brand response', i: 'doc', tip: 'A clear, on-brand reply is drafted.' },
      { t: 'Escalate if unsure', s: 'low-confidence → human', i: 'shield', human: true, tip: 'Low-confidence cases escalate to a human instead of guessing.' },
      { t: 'Send', s: 'reply + log', i: 'send', tip: 'Reply sent and logged (with consent) for insight.' },
    ],
  },
];

export const TABS = [
  { label: 'Content Agent', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>' },
  { label: 'SEO Audit', icon: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>' },
  { label: 'Support Chatbot', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
];
