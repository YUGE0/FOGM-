import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { LEGAL_DOCS, LEGAL_ENTITIES } from "../data/legal";

// Display order within each entity section.
const ORDER = [
  "mauritius-disclosure",
  "risk-warning",
  "additional-risk-disclosure",
  "terms-and-conditions",
  "security-statement-and-privacy-policy",
  "regulatory-disclaimers",
  "data-protection",
  "kyc-aml",
  "saint-lucia-disclosure",
  "saint-lucia-risk-warning",
  "saint-lucia-trading-conditions",
  "saint-lucia-privacy-policy",
];

const docsFor = (entityId) =>
  ORDER.filter((slug) => LEGAL_DOCS[slug]?.entity === entityId);

export default function Legal() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal & Documents" }]}
        title="Legal & documents"
        description="Each entity you can hold an account with publishes its own terms, disclosures and policies. FastOne Global Markets LLC (FOGM) acts only as a promoting and introducing entity."
        watermark="Legal"
      />

      {LEGAL_ENTITIES.map((entity, idx) => {
        const docs = docsFor(entity.id);
        return (
          <section
            key={entity.id}
            className={`section ${idx % 2 === 1 ? "section--soft" : ""}`}
          >
            <div className="container">
              <div className="section-head">
                <div className="eyebrow">Entity {String(idx + 1).padStart(2, "0")}</div>
                <h2>{entity.name}</h2>
                <p>{entity.licence}</p>
              </div>

              <div className="article-rows">
                {docs.map((slug, i) => (
                  <Link key={slug} to={`/legal/${slug}`} className="article-row">
                    <span className="article-row__idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="article-row__body">
                      <h3>{LEGAL_DOCS[slug].name}</h3>
                      <p>{LEGAL_DOCS[slug].summary}</p>
                    </span>
                    <span className="article-row__meta">
                      <span className="article-row__arr">→</span>
                    </span>
                  </Link>
                ))}
              </div>

            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Agreements</div>
            <h2>Client agreement</h2>
          </div>
          <div className="article-rows">
            <a
              className="article-row"
              href="/docs/fastone-client-agreement.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="article-row__idx">01</span>
              <span className="article-row__body">
                <h3>Client Agreement</h3>
                <p>The full client agreement governing your trading account.</p>
              </span>
              <span className="article-row__meta">
                <span className="article-row__tag">PDF</span>
                <span className="article-row__arr">↓</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container prose">
          <h2>Regulatory status</h2>
          <p>
            FastOne Global Markets LLC (FOGM) is licensed and regulated by the UAE Capital Market
            Authority (CMA), formerly the Securities and Commodities Authority (SCA), Licence No.
            C113011860. FOGM acts solely as a promoting and introducing entity and does not execute
            trades, operate trading accounts, provide brokerage services, or receive, hold or
            control client funds.
          </p>

          <h2>Complaints</h2>
          <p>
            If you are unhappy with any aspect of our service, please see our{" "}
            <Link to="/complaints">complaints process</Link>, contact our support team at{" "}
            <a href="mailto:support@fastoneglobalmarkets.com">support@fastoneglobalmarkets.com</a>,
            or call +971 52 165 1531.
          </p>
        </div>
      </section>

      <CtaBand
        kicker="Questions"
        title="Need a policy explained in plain language?"
        text="Our support team is available around the clock, Monday to Friday."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
