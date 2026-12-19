import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const stats = [
  { value: "98%", label: "of trades executed in less than 0.1 seconds" },
  { value: "99.5%", label: "of orders filled at the requested price" },
  { value: "99.9%", label: "of market orders executed instantly" },
  { value: "99%+", label: "platform uptime" },
];

const advantages = [
  {
    title: "Fast execution",
    text: "Over 98% of trades executed in less than 0.1 seconds.",
  },
  {
    title: "Filled at your price",
    text: "99.5% of orders filled at the requested price, backed by deep liquidity.",
  },
  {
    title: "Trade with confidence",
    text: "No hidden fees. What you see is what you pay.",
  },
  {
    title: "Always in control",
    text: "99.9% of market orders executed instantly.",
  },
  {
    title: "Uninterrupted trading",
    text: "Over 99% uptime.",
  },
  {
    title: "Trusted reliability",
    text: "Consistent execution on every order.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading" }, { name: "Pricing & Execution" }]}
        title="No dealing desk. Straight to the market."
        description="Deep liquidity and fast, precise execution. Your orders go straight to the market."
      >
        <a href={REGISTER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Open Account
        </a>
        <Link to="/contact" className="btn btn--ghost">
          Contact Us
        </Link>
      </PageHero>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Execution in numbers</div>
            <h2>Built for speed and accuracy.</h2>
          </div>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Execution</div>
            <h2>What NDD execution means for you.</h2>
          </div>
          <div className="feature-grid">
            {advantages.map((a) => (
              <div className="feature-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start trading now"
        text="Open an account and trade with NDD execution."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
