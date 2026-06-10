import { CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function Contact() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: '32px' }}>
            <span className="kicker">Contact · book a free demo</span>
            <h2>Let's map your first agent.</h2>
            <p className="lead">
              Tell us the task you keep redoing. We'll come back with a plan and, in the free POC, a real agent running
              on a slice of it — no commitment, no card.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" id="demo" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <CtaForm />
        </div>
      </section>
    </div>
  );
}
