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
            <h2>FOGM promotes and introduces — it does not hold your money</h2>
            <p>
              Being straight about who does what matters more than a badge. Here is exactly where
              FOGM sits, and who handles your account.
            </p>
          </div>
          <div className="feature-grid">
            <div className="feature-card">
              <h3>UAE CMA licensed</h3>
              <p className="method-note">Licence No. C113011860</p>
              <p>
                FOGM is licensed and regulated by the UAE Capital Market Authority (“CMA”), formerly
                the Securities and Commodities Authority (“SCA”).
              </p>
            </div>
            <div className="feature-card">
              <h3>Promoting &amp; introducing only</h3>
              <p className="method-note">Scope of our licence</p>
              <p>
                FOGM does not execute trades, operate trading accounts, provide brokerage services,
                or receive, hold or control client funds.
              </p>
            </div>
            <div className="feature-card">
              <h3>Your account provider</h3>
              <p className="method-note">Where your money sits</p>
              <p>
                Onboarding, KYC/AML, execution, deposits, withdrawals and custody of funds are
                handled exclusively by the entity you open an account with.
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
                  <strong>FastOne Markets Limited</strong> — incorporated in Saint Lucia, License
                  2024-00240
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
