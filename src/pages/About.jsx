import { ProofSection, FaqList, CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function About() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">About Stratos</span>
            <h2>Engineer-built. Human-centred.</h2>
            <p className="lead">
              Stratos was founded by a full-stack (MERN) engineer who moved from shipping web apps to building AI
              agents. The philosophy is simple: automate the repetitive parts, keep a human on the judgment calls, and
              never hand over control you'd want to keep. Custom, not cookie-cutter — every agent is built around the
              workflow it's meant to run.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ProofSection />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head" style={{ textAlign: 'center', margin: '0 auto 46px' }}>
            <span className="kicker" style={{ justifyContent: 'center' }}>
              FAQ
            </span>
            <h2>Questions, answered.</h2>
          </Reveal>
          <FaqList />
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
