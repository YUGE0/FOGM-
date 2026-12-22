import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { EDUCATION_ARTICLES } from "../data/education";
import { REGISTER_URL } from "../data/site";

const order = [
  { slug: "trading-101", href: "/education/trading-101" },
  { slug: "risk-guide", href: "/education/risk-guide" },
  { slug: "trading-strategies-101", href: "/education/trading-strategies-101" },
  { slug: "trading-psychology", href: "/education/trading-psychology" },
  {
    slug: "position-trading",
    href: "/education/trading-strategies-101#position",
    name: "Position Trading",
    summary: "A long-term strategy focused on holding positions for extended periods.",
    level: "Experienced",
  },
  {
    slug: "trend-trading",
    href: "/education/trading-strategies-101#trend",
    name: "Trend Trading",
    summary: "Trading in the direction of the prevailing trend.",
    level: "Experienced",
  },
];

export default function Education() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Education", href: "/education" }, { name: "Education Hub" }]}
        title="Learn the craft. Keep the edge."
        description="Guides for every stage, from first principles to strategy, risk and psychology."
      >
        <Link to="/education/trading-101" className="btn btn--primary btn-lg" data-fx>
          Start with Trading 101
        </Link>
        <a href={REGISTER_URL} className="btn btn--ghost btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open Demo Account
        </a>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">The library</div>
          <h2 className="h2">Six guides, zero fluff.</h2>
          <p className="lead">New? Start at the top. Experienced? Jump to strategy and psychology.</p>
          <div className="grid g3 mt40">
            {order.map((item, i) => {
              const a = EDUCATION_ARTICLES[item.slug] || item;
              return (
                <Link key={item.slug} to={item.href} className="vcard" style={{ borderRadius: 28 }}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="num">0{i + 1}</span>
                      <span className="badge">{item.level || a.level}</span>
                    </div>
                    <div className="h3" style={{ marginTop: 24 }}>{item.name || a.name}</div>
                    <p>{item.summary || a.summary}</p>
                  </div>
                  <span className="go">Read →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title="Put it into practice, risk-free."
        text="Open a demo account and trade with virtual funds while you learn."
        buttonText="Open Demo Account"
        secondaryText="Talk to an Expert"
        secondaryHref="/contact"
      />
    </>
  );
}
