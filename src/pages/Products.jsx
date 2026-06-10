import { ProductsGrid, CtaForm } from '../components/sections.jsx';
import { Reveal } from '../components/Motion.jsx';

export default function Products() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="kicker">Proof you ship</span>
            <h2>Four agents we've already built.</h2>
            <p className="lead">
              Not concepts — working products. Each one becomes the starting point for something customized to you.
            </p>
          </Reveal>
          <ProductsGrid />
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
