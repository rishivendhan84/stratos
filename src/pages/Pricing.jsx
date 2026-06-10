import { PricingCards, FaqList, CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function Pricing() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">Engagement</span>
            <h2>Scoped per project. Start free.</h2>
            <p className="lead">
              No fixed price list — because no two workflows are the same. Every engagement begins with a free
              proof-of-concept so you validate value before committing budget.
            </p>
          </Reveal>
          <PricingCards />
        </div>
      </section>

      <section className="section" id="faq">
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
