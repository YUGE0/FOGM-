import PageHero from "../components/PageHero";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";

export default function Accounts() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading" }, { name: "Accounts" }]}
        title="Compare Trading Accounts Offered Through Our Execution Partners"
        description="Explore flexible trading account structures tailored to your strategies, powered by top-tier global liquidity providers and execution venues."
      />

      <section className="section">
        <div className="container">
          <AccountCards />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <h2>How to get started</h2>
            <p>
              Four steps from sign-up to your first trade — and the onboarding process is so smooth
              you won't have to worry about a thing.
            </p>
          </div>
          <div className="steps">
            <div className="step-card">
              <div className="step-card__num">1</div>
              <h3>Open account</h3>
              <p>Register using your full name, email and password.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">2</div>
              <h3>KYC</h3>
              <p>Upload your proof of identity and address so we can verify you.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">3</div>
              <h3>Fund</h3>
              <p>Fund your account using any of the multiple methods.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">4</div>
              <h3>Start trading</h3>
              <p>Use the desktop or mobile platform to launch your trades.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Still not sure which account to choose?"
        text="Talk to our team — we'll help you find the right fit."
        buttonText="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
