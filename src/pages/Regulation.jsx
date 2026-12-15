import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

export default function Regulation() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Regulation" }]}
        title="Licensed, and clear about our role"
        description="FastOne Global Markets LLC (FOGM) is licensed and regulated by the UAE Capital Market Authority (CMA), formerly the Securities and Commodities Authority (SCA), Licence No. C113011860."
        watermark="Licensed"
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Our role</div>
            <h2>FastOne Global Markets LLC arranges and introduces — it does not hold your money</h2>
            <p>
              Being transparent about our exact role matters more than a badge. Here is where
              FastOne Global Markets LLC sits in your trading journey.
            </p>
          </div>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>FastOne Global Markets LLC</h3>
              <p className="method-note">Licence No. C113011860</p>
              <p>
                FastOne Global Markets LLC is licensed and regulated by the UAE Capital Market
                Authority (“CMA”), formerly the Securities and Commodities Authority (“SCA”), to
                facilitate multi-asset market access.
              </p>
            </div>
            <div className="feature-card">
              <h3>FastOne Global Markets LLC introduces</h3>
              <p className="method-note">Scope of our licence</p>
              <p>
                FastOne Global Markets LLC introduces clients and arranges access to regulated global
                venues across forex, equities, commodities, indices, and derivatives without
                executing trades or holding funds.
              </p>
            </div>
            <div className="feature-card">
              <h3>Your regulated counterparty</h3>
              <p className="method-note">Where your account sits</p>
              <p>
                Onboarding, KYC/AML, trade execution, deposits, withdrawals, and custody of funds
                are handled exclusively by the regulated executing entity you open an account with.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container split">
          <div className="split__img">
            <img src="/images/regulations.jpg" alt="Regulation" />
          </div>
          <div>
            <div className="eyebrow">The structure</div>
            <h2>Who you actually trade with</h2>
            <p>
              Under separate Promotion and Introduction Agreements, FOGM introduces eligible clients
              to the regulated entities below. Your account, your funds and your trades sit with the
              entity you sign up to — under its own terms, policies and applicable laws.
            </p>
            <ul className="checklist">
              <li>
                <span>
                  <strong>FastOne Global Financial Markets Limited</strong> — regulated by the
                  Financial Services Commission of Mauritius, License C113011860
                </span>
              </li>
              <li>
                <span>
                  <strong>FastOne Global Markets LLC (FOGM)</strong> — UAE CMA licensed promoting
                  and introducing entity
                </span>
              </li>
            </ul>
            <Link to="/legal/mauritius-disclosure" className="btn btn--ghost">
              Read the entity disclosures
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Trade with confidence"
        title="Know exactly who you're dealing with"
        text="Read the entity disclosures before you open an account."
        buttonText="View Legal & Documents"
        buttonHref="/legal"
      />
    </>
  );
}
