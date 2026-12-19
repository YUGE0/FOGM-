import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { EDUCATION_ARTICLES } from "../data/education";
import { REGISTER_URL } from "../data/site";

const order = [
  "trading-101",
  "risk-guide",
  "trading-strategies-101",
  "trading-psychology",
  "position-trading",
  "trend-trading",
];

export default function Education() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Education" }, { name: "Education Hub" }]}
        title="Learn the craft. Keep the edge."
        description="Guides for every stage, from first principles to strategy, risk and psychology."
        watermark="Learn"
      >
        <Link to="/education/trading-101" className="btn btn--primary">
          Start with Trading 101
        </Link>
        <a href={REGISTER_URL} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
          Open Demo Account
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">The library</div>
            <h2>Six guides, zero fluff.</h2>
            <p>New? Start at the top. Experienced? Jump to strategy and psychology.</p>
          </div>
          <div className="article-rows">
            {order.map((slug, i) => {
              const a = EDUCATION_ARTICLES[slug];
              return (
                <Link key={slug} to={`/education/${slug}`} className="article-row">
                  <span className="article-row__idx">0{i + 1}</span>
                  <span className="article-row__body">
                    <h3>{a.name}</h3>
                    <p>{a.summary}</p>
                  </span>
                  <span className="article-row__meta">
                    <span className="article-row__tag">{a.level}</span>
                    <span className="article-row__arr">→</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Practice mode"
        title="Put it into practice, risk-free."
        text="Open a demo account and trade with virtual funds while you learn."
        buttonText="Open Demo Account"
        secondaryText="Talk to an Expert"
        secondaryHref="/contact"
      />
    </>
  );
}
