import { ServicesBento, ProcessSteps, StackRow, CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function Services() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">What we build</span>
            <h2>Custom, not cookie-cutter.</h2>
            <p className="lead">
              Every engagement is built around <em>your</em> workflow. Two flagship offers, plus the supporting work
              that wires AI into how you actually operate.
            </p>
          </Reveal>
          <ServicesBento />
        </div>
      </section>

      <section className="section" id="process">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">How we work</span>
            <h2>A low-risk path to a real agent.</h2>
            <p className="lead">Transparent, staged, and designed with human-in-the-loop built in from the start.</p>
          </Reveal>
          <ProcessSteps />
        </div>
      </section>

      <section className="section" id="stack">
        <div className="wrap">
          <Reveal className="sec-head" style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>
              Built on a serious stack
            </span>
            <h2>Models &amp; tools we build with.</h2>
          </Reveal>
          <StackRow />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <CtaForm />
        </div>
      </section>
    </div>
  );
}
