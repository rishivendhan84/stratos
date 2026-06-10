import { useCallback, useEffect, useRef, useState } from 'react';
import { SCN, TABS, iconSvg } from '../data/visualizer.js';
import { Reveal } from './Motion.jsx';

const isReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function WorkflowVisualizer() {
  const [cur, setCur] = useState(0);
  const [nodeStates, setNodeStates] = useState([]); // '' | 'active' | 'done' | 'active waiting'
  const [editedSubs, setEditedSubs] = useState({});
  const [pausedAt, setPausedAt] = useState(-1);
  const [running, setRunning] = useState(false);
  const [runLabel, setRunLabel] = useState('Run workflow');
  const [flowEdge, setFlowEdge] = useState(-1);
  const [edges, setEdges] = useState([]);
  const [counter, setCounter] = useState({ text: '0', label: 'time saved appears after a run', big: false });
  const [out, setOut] = useState({ show: false, html: '' });
  const [tip, setTip] = useState({ show: false, text: '', x: 0, y: 0 });

  const canvasRef = useRef(null);
  const nodeRefs = useRef([]);
  const iRef = useRef(0);
  const runningRef = useRef(false);
  const timerRef = useRef(null);
  const counterTimer = useRef(null);

  const nodes = SCN[cur].nodes;

  /* ---------- edges ---------- */
  const drawEdges = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cr = canvas.getBoundingClientRect();
    const els = nodeRefs.current.filter(Boolean);
    const next = [];
    for (let i = 0; i < els.length - 1; i++) {
      const a = els[i].getBoundingClientRect();
      const b = els[i + 1].getBoundingClientRect();
      const ax = a.left - cr.left, ay = a.top - cr.top;
      const bx = b.left - cr.left, by = b.top - cr.top;
      const horizontal = Math.abs(b.left - a.left) > Math.abs(b.top - a.top);
      let p;
      if (horizontal) {
        const x1 = ax + a.width, y1 = ay + a.height / 2, x2 = bx, y2 = by + b.height / 2, mx = (x1 + x2) / 2;
        p = 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2;
      } else {
        const x1 = ax + a.width / 2, y1 = ay + a.height, x2 = bx + b.width / 2, y2 = by, my = (y1 + y2) / 2;
        p = 'M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2;
      }
      next.push({ d: p, warm: !!(nodes[i + 1] && nodes[i + 1].human) });
    }
    setEdges(next);
  }, [nodes]);

  /* ---------- reset on scenario change ---------- */
  const resetScenario = useCallback(() => {
    clearTimeout(timerRef.current);
    clearInterval(counterTimer.current);
    runningRef.current = false;
    iRef.current = 0;
    setRunning(false);
    setPausedAt(-1);
    setFlowEdge(-1);
    setEditedSubs({});
    setNodeStates(SCN[cur].nodes.map(() => ''));
    setRunLabel('Run workflow');
    setCounter({ text: '0', label: 'time saved appears after a run', big: false });
    setOut({ show: false, html: '' });
  }, [cur]);

  useEffect(() => {
    resetScenario();
    const raf = requestAnimationFrame(drawEdges);
    const t1 = setTimeout(drawEdges, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawEdges);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  useEffect(() => {
    let rz;
    const onResize = () => {
      clearTimeout(rz);
      rz = setTimeout(drawEdges, 120);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      clearTimeout(rz);
    };
  }, [drawEdges]);

  useEffect(() => () => {
    clearTimeout(timerRef.current);
    clearInterval(counterTimer.current);
  }, []);

  /* ---------- counter ---------- */
  const animateCounter = () => {
    const sc = SCN[cur];
    if (sc.special247) {
      setCounter({ text: '24/7', label: sc.cl, big: true });
      return;
    }
    if (isReduced()) {
      setCounter({ text: sc.saved + sc.suffix, label: sc.cl, big: false });
      return;
    }
    let n = 0;
    const step = Math.max(1, sc.saved / 40);
    setCounter((c) => ({ ...c, label: sc.cl, big: false }));
    counterTimer.current = setInterval(() => {
      n += step;
      if (n >= sc.saved) {
        n = sc.saved;
        clearInterval(counterTimer.current);
      }
      setCounter((c) => ({ ...c, text: Math.round(n) + sc.suffix }));
    }, 22);
  };

  const finish = () => {
    runningRef.current = false;
    setRunning(false);
    setRunLabel('Run again');
    animateCounter();
    setOut({ show: true, html: SCN[cur].out });
  };

  /* ---------- staged execution ---------- */
  const tick = useCallback(() => {
    const list = SCN[cur].nodes;
    const i = iRef.current;
    const delay = isReduced() ? 40 : 680;

    setNodeStates((prev) => {
      const n = [...prev];
      if (i > 0) n[i - 1] = 'done';
      if (i < list.length) n[i] = list[i].human ? 'active waiting' : 'active';
      return n;
    });
    setFlowEdge(i > 0 ? i - 1 : -1);

    if (i >= list.length) {
      finish();
      return;
    }
    if (list[i].human) {
      runningRef.current = false;
      setRunning(false);
      setPausedAt(i);
      setRunLabel('Waiting for you…');
      return;
    }
    iRef.current = i + 1;
    timerRef.current = setTimeout(tick, delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  const runFrom = (start) => {
    runningRef.current = true;
    setRunning(true);
    setRunLabel('Running…');
    setOut({ show: false, html: '' });
    iRef.current = start;
    tick();
  };

  const onRun = () => {
    if (runningRef.current) return;
    clearTimeout(timerRef.current);
    clearInterval(counterTimer.current);
    setNodeStates(nodes.map(() => ''));
    setEditedSubs({});
    setPausedAt(-1);
    setFlowEdge(-1);
    setCounter({ text: '0', label: 'time saved appears after a run', big: false });
    setOut({ show: false, html: '' });
    requestAnimationFrame(() => runFrom(0));
  };

  const approve = () => {
    const i = pausedAt;
    setPausedAt(-1);
    setNodeStates((prev) => {
      const n = [...prev];
      n[i] = 'active';
      return n;
    });
    iRef.current = i + 1;
    runningRef.current = true;
    setRunning(true);
    setRunLabel('Running…');
    timerRef.current = setTimeout(tick, isReduced() ? 40 : 300);
  };

  const edit = () => {
    setEditedSubs((e) => ({ ...e, [pausedAt]: true }));
  };

  /* ---------- tooltip ---------- */
  const showTip = (el, text) => {
    const canvas = canvasRef.current;
    if (!canvas || !el) return;
    const cr = canvas.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const x = r.left - cr.left + r.width / 2;
    const y = r.top - cr.top - 10;
    setTip({ show: true, text, x: Math.min(Math.max(x, 90), cr.width - 90), y });
  };
  const hideTip = () => setTip((t) => ({ ...t, show: false }));

  const onTab = (idx) => {
    if (idx === cur) return;
    setCur(idx);
  };

  return (
    <section className="viz-wrap" id="visualizer">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="kicker">Signature · the website is the demo</span>
          <h2>Watch an agent actually work.</h2>
          <p className="lead">
            Pick a workflow. Hit run. The agent executes node-by-node and pauses at the{' '}
            <strong style={{ color: 'var(--warm)' }}>human-in-the-loop</strong> step — so you see exactly where control
            stays with you.
          </p>
        </Reveal>

        <Reveal className="viz-shell" amount={0.1} scaleFrom={1}>
          <div className="viz-top">
            <div className="viz-tabs" role="tablist" aria-label="Workflow scenarios">
              {TABS.map((tab, i) => (
                <button
                  key={tab.label}
                  className="viz-tab"
                  role="tab"
                  aria-selected={cur === i}
                  onClick={() => onTab(i)}
                >
                  <svg
                    className="ic"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    dangerouslySetInnerHTML={{ __html: tab.icon }}
                  />
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="viz-247">
              <span className="live" />
              runs 24/7
            </span>
          </div>

          <div className="canvas" ref={canvasRef}>
            <svg className="edges" preserveAspectRatio="none">
              {edges.map((e, i) => (
                <path
                  key={i}
                  d={e.d}
                  className={(flowEdge === i ? 'flow ' : '') + (e.warm ? 'warm' : '')}
                />
              ))}
            </svg>

            <div className="nodes">
              {nodes.map((n, i) => {
                const edited = editedSubs[i];
                return (
                  <div
                    key={i}
                    ref={(el) => (nodeRefs.current[i] = el)}
                    className={'node' + (n.human ? ' human' : '') + (nodeStates[i] ? ' ' + nodeStates[i] : '')}
                    tabIndex={0}
                    role="listitem"
                    aria-label={n.t + ': ' + n.s}
                    onMouseEnter={(e) => showTip(e.currentTarget, n.tip)}
                    onMouseLeave={hideTip}
                    onFocus={(e) => showTip(e.currentTarget, n.tip)}
                    onBlur={hideTip}
                  >
                    <span className="nstep">{i + 1}</span>
                    <div className="nh">
                      <div className="nic" dangerouslySetInnerHTML={{ __html: iconSvg(n.i) }} />
                      <div className="ntitle">{n.t}</div>
                    </div>
                    <div
                      className="nsub"
                      style={edited ? { color: 'var(--warm)' } : undefined}
                    >
                      {edited ? 'edited · re-approved' : n.s}
                    </div>
                    {pausedAt === i && (
                      <div className="approve">
                        <button className="ap" onClick={approve}>
                          ✓ Approve
                        </button>
                        <button className="ed" onClick={edit}>
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div
              className={'node-tip' + (tip.show ? ' show' : '')}
              style={{ left: tip.x + 'px', top: tip.y + 'px', transform: 'translate(-50%,-100%)' }}
            >
              {tip.text}
            </div>
          </div>

          <div className="viz-foot">
            <button className="run-btn" onClick={onRun} disabled={running}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>{runLabel}</span>
            </button>
            <div className="counter">
              <span className="big" style={counter.big ? { fontSize: '1.7rem' } : undefined}>
                {counter.text}
              </span>
              <span className="cl">{counter.label}</span>
            </div>
            <div className={'viz-output' + (out.show ? ' show' : '')}>
              <svg className="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span dangerouslySetInnerHTML={{ __html: out.html }} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
