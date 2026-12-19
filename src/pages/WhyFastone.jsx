import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const advantages = [
  {
    title: "75+ instruments",
    text: "Currencies, bullion, indices and more CFDs.",
  },
  {
    title: "Competitive spreads",
    text: "Raw spreads that are actually raw.",
  },
  {
    title: "Sharp trading execution",
    text: "Fast, accurate execution.",
  },
  {
    title: "Global presence",
    text: "Present in Europe, MENA and South East Asia, with 25+ years of combined management experience.",
  },
  {
    title: "Powerful trading terminals",
    text: "MT4 and MT5, plus EA and AI tools.",
  },
  {
    title: "Customer experience",
    text: "Customer support 24/7, all year round.",
  },
];

export default function WhyFastone() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Why Choose Us" }]}
        title="The advantages of trading with Fastone."
        description="The main reasons clients choose us."
      >
        <a href={REGISTER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Open Account
        </a>
        <Link to="/contact" className="btn btn--ghost">
          Contact Us
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Six reasons</div>
            <h2>Why traders choose us.</h2>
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
        title="Ready to start trading?"
        text="Open an account in minutes."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
