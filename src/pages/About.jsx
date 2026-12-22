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
    navy: true,
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company", href: "/company/about" }, { name: "About Fastone" }]}
        title="About Fastone Markets."
        description="An International Business Company, part of a global financial group."
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open an Account
        </a>
        <Link to="/partners" className="btn btn--ghost btn-lg" data-fx>
          Become a Partner
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Our heritage</div>
            <h2 className="h2">International experience across three regions.</h2>
          </div>
          <div className="prose">
            <p>Active across Europe, MENA and Southeast Asia. We offer transparent, low-latency trading and introducing broker solutions.</p>
            <p>
              Today the group covers global multi-asset markets from a single account: currencies,
              precious metals, energy, indices, futures and crypto, all on MetaTrader 4 and MetaTrader 5.
            </p>
            <p>
              Our senior team brings over 25 years of combined experience in brokerage operations, risk
              and compliance, and works closely with Introducing Brokers and institutional partners
              worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">What drives us</div>
          <h2 className="h2">Strategy, vision and values.</h2>
          <div className="grid g3 mt40">
            {pillars.map((p) => (
              <div className={`vcard${p.navy ? " navy" : ""}`} key={p.title}>
                <div className="h3">{p.title}</div>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <div className="vcard glass mt40" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div>
              <div className="eyebrow" style={{ fontSize: 12 }}>Legal &amp; corporate information</div>
              <p style={{ marginTop: 8, maxWidth: 720 }}>
                This website is owned and operated by Fastone Markets Limited, an International Business
                Company. Its registration number and registered office are shown in the footer of every page.
              </p>
            </div>
            <Link to="/legal" className="btn btn--ghost btn-sm" data-fx>
              Legal &amp; Documents
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Get started with Fastone"
        text="Open an account or become a partner today."
        secondaryText="Become a Partner"
        secondaryHref="/partners"
      />
    </>
  );
}
