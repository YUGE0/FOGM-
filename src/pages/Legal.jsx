import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const docs = [
  {
    href: "/legal/risk-warning",
    title: "Risk Disclosure Notice",
    text: "The risks of leveraged OTC products such as CFDs and rolling spot contracts.",
  },
  {
    href: "/legal/data-protection",
    title: "Data Protection Policy",
    text: "How we collect, use, share, store and protect your personal data, and our use of cookies.",
  },
  {
    href: "/legal/service-availability",
    title: "Service Availability",
    text: "Where our services are offered and how eligibility is confirmed.",
  },
  {
    href: "/complaints",
    title: "Complaints",
    text: "How to raise a complaint and how quickly we respond.",
  },
];

export default function Legal() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal & Documents" }]}
        title="Legal & documents."
        description="Corporate information, risk disclosures and policies for Fastone Markets Limited. Please read them before you open an account."
        watermark="Legal"
      />

      <section className="section">
        <div className="container">
          <div className="feature-card">
            <div className="eyebrow">Legal &amp; corporate information</div>
            <p>
              This website is owned and operated by Fastone Markets Limited, an International Business
              Company. Its registration number and registered office are shown in the footer of every page.
            </p>
          </div>
          <div className="feature-grid" style={{ marginTop: 24 }}>
            {docs.map((doc) => (
              <Link key={doc.href} to={doc.href} className="feature-card">
                <h3>{doc.title}</h3>
                <p>{doc.text}</p>
                <span className="link">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container prose">
          <h2 id="restricted">Service availability</h2>
          <p>
            Fastone serves clients in many countries around the world. Our services are offered only
            where local law and regulation allow, so they are not available in every jurisdiction.
          </p>
          <p>
            Your country of residence is checked when you register, as part of identity verification.
            If we are unable to open an account where you live, we will let you know during registration.
          </p>
          <p>
            Availability can change as regulations change. To check whether we can serve you before you
            apply, <Link to="/contact">contact our team</Link>.
          </p>

          <h2>Risk warning</h2>
          <p>
            Trading leveraged over-the-counter (OTC) products, including Contracts for Differences (CFDs)
            and rolling spot foreign exchange contracts, carries a high level of risk to your capital and
            may not be suitable for all investors. Leverage can work both to your advantage and disadvantage,
            and you may lose all of your invested capital. Before deciding to trade, you should carefully
            consider your investment objectives, level of experience, and risk appetite, and read our full{" "}
            <Link to="/legal/risk-warning">Risk Disclosure Notice</Link> and Client Agreement. Do not invest
            money you cannot afford to lose.
          </p>

          <h2>Regional restrictions</h2>
          <p>
            Fastone Markets Limited does not provide services to FATF blacklist countries and any
            jurisdiction where the licensee is restricted/prohibited to provide its services and other
            jurisdiction currently subject to comprehensive international sanctions. See service availability.
          </p>

          <h2>Disclaimer</h2>
          <p>
            Information on this site is not directed at residents in any country or jurisdiction where such
            distribution or use would be contrary to local law or regulation. You are strongly advised to
            obtain independent financial, legal and tax advice before proceeding with any currency or spot
            metals trade. Nothing in this site should be read or construed as constituting advice on the
            part of FASTONE MARKETS LIMITED or any of its affiliates, directors, officers or employees.
          </p>
        </div>
      </section>

      <CtaBand
        title="Need a policy explained in plain language?"
        text="Our support team is available around the clock, Monday to Friday."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
