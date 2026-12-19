import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const pillars = [
  {
    title: "Our strategy",
    text: "We grow through hands-on client support, compliant workflows and commercial terms tailored to each partner.",
  },
  {
    title: "Our vision",
    text: "To be the provider of choice, known for putting clients first, easy platform access, compliance and steady innovation.",
  },
  {
    title: "Our values",
    text: "Integrity, innovation, teamwork and full transparency with every client and partner.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "About Fastone" }]}
        title="About Fastone Markets."
        description="An International Business Company, part of a global financial group."
      >
        <a href={REGISTER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Open an Account
        </a>
        <Link to="/partners" className="btn btn--ghost">
          Become a Partner
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Our heritage</div>
            <h2>International experience across three regions.</h2>
          </div>
          <div className="prose">
            <p>
              Active across Europe, MENA and Southeast Asia. We offer transparent, low-latency trading
              and introducing broker solutions.
            </p>
            <p>
              Today the group covers global multi-asset markets from a single account: currencies,
              precious metals, energy, indices, futures and crypto, all on MetaTrader 4 and MetaTrader 5.
            </p>
            <p>
              Our senior team brings over 25 years of combined experience in brokerage operations, risk
              and compliance, and works closely with Introducing Brokers and institutional partners worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">What drives us</div>
            <h2>Strategy, vision and values.</h2>
          </div>
          <div className="feature-grid">
            {pillars.map((p) => (
              <div className="feature-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <div className="feature-card" style={{ marginTop: 40 }}>
            <div className="eyebrow">Legal &amp; corporate information</div>
            <p>
              This website is owned and operated by Fastone Markets Limited, an International Business
              Company. Its registration number and registered office are shown in the footer of every page.
            </p>
            <Link to="/legal" className="btn btn--ghost" style={{ marginTop: 16 }}>
              Legal &amp; Documents
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Get started with Fastone"
        text="Open an account or become a partner today."
        buttonText="Open an Account"
        secondaryText="Become a Partner"
        secondaryHref="/partners"
      />
    </>
  );
}
