import { CaseStudy, ProofSection, CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function Work() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">Work · case studies</span>
            <h2>Real agents, real time saved.</h2>
            <p className="lead">
              A look at what we've shipped — with honest, POC-labelled figures rather than invented client metrics.
            </p>
          </Reveal>
          <CaseStudy />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ProofSection />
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
