import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { EDUCATION_ARTICLES } from "../data/education";
import { REGISTER_URL } from "../data/site";
import { badge, card, cardLink, cardP, cx, eyebrow, go, grid3, h2, h3, lead, num, wrap } from "../ui";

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
        <Btn to="/education/trading-101" size="lg">Start with Trading 101</Btn>
        <Btn href={REGISTER_URL} variant="ghost" size="lg">Open Demo Account</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>The library</div>
          <h2 className={h2} data-reveal>Six guides, zero fluff.</h2>
          <p className={lead} data-reveal>New? Start at the top. Experienced? Jump to strategy and psychology.</p>
          <div className={cx(grid3, "mt-10")}>
            {order.map((item, i) => {
              const a = EDUCATION_ARTICLES[item.slug] || item;
              return (
                <Link key={item.slug} to={item.href} className={cx(card, cardLink, "rounded-[28px]")} data-reveal>
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={num}>0{i + 1}</span>
                      <span className={badge}>{item.level || a.level}</span>
                    </div>
                    <div className={cx(h3, "mt-6")}>{item.name || a.name}</div>
                    <p className={cardP}>{item.summary || a.summary}</p>
                  </div>
                  <span className={go}>Read →</span>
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
