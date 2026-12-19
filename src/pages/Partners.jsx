import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { LOGIN_URL } from "../data/site";

const howItWorks = [
  {
    title: "Refer traders",
    text: "Introduce traders. When they open an account and trade, you start earning.",
  },
  {
    title: "Earn as they trade",
    text: "Up to 75% of the revenue from each active trader you refer: fees, spreads and commissions.",
  },
  {
    title: "Continuous income",
    text: "Your income continues for as long as your traders stay active.",
  },
];

const steps = [
  {
    title: "Register",
    text: "Fill in a short form. We review it the same day.",
  },
  {
    title: "Refer",
    text: "Get your tracking link and marketing tools.",
  },
  {
    title: "Earn rewards",
    text: "Refer traders and earn as soon as they trade.",
  },
];

const whyPartner = [
  {
    title: "High payouts",
    text: "A revenue share of up to 75%.",
  },
  {
    title: "Advanced trading environment",
    text: "Top-tier trading tools, competitive spreads and leverage up to 1:500 for your clients.",
  },
  {
    title: "Comprehensive support",
    text: "Marketing materials, a dedicated account manager and daily market analysis.",
  },
  {
    title: "Transparent reporting",
    text: "Detailed reports that track your referrals and earnings in real time.",
  },
];

export default function Partners() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Partners" }]}
        title="Earn up to 75% of our revenue."
        description="Our Introducing Broker programme pays you a share of the revenue from the traders you refer. The more they trade, the more you earn."
      >
        <a href={LOGIN_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Create Partner Account
        </a>
        <Link to="/contact" className="btn btn--ghost">
          Talk to us
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Referrals that lead to real rewards.</h2>
          </div>
          <div className="feature-grid">
            {howItWorks.map((h) => (
              <div className="feature-card" key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Get started</div>
            <h2>Three steps to becoming a partner.</h2>
            <p>Join the IB programme and grow with our support and tools.</p>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step-card" key={s.title}>
                <div className="step-card__num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why partner with us</span>
            <h2>A commission structure that pays.</h2>
            <p>A commission structure built for consistent revenue.</p>
          </div>
          <div className="feature-grid">
            {whyPartner.map((w) => (
              <div className="feature-card" key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Join our network of successful IBs"
        text="For individuals and companies alike."
        buttonText="Partner with us"
        buttonHref={LOGIN_URL}
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
