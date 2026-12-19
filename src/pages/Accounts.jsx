import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

export default function Accounts() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading" }, { name: "Accounts" }]}
        title="Compare our trading accounts."
        description="Three account types for different ways of trading, backed by top-tier liquidity."
      >
        <a href={REGISTER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Open Account
        </a>
        <Link to="/#calculator" className="btn btn--ghost">
          Margin calculator
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Accounts</div>
            <h2>Three accounts. One for every style.</h2>
            <p>All accounts trade on MT4 and MT5, with a 0.01 lot minimum trade size.</p>
          </div>
          <AccountCards />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">How to get started</div>
            <h2>Four steps from sign-up to your first trade.</h2>
            <p>Sign up, verify, fund and trade.</p>
          </div>
          <div className="steps">
            <div className="step-card">
              <div className="step-card__num">01</div>
              <h3>Open account</h3>
              <p>Sign up with your name, email and password.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">02</div>
              <h3>KYC</h3>
              <p>Upload proof of identity and address.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">03</div>
              <h3>Fund</h3>
              <p>Fund your account by bank transfer, card, Skrill or USDT.</p>
            </div>
            <div className="step-card">
              <div className="step-card__num">04</div>
              <h3>Start trading</h3>
              <p>Place your first trade on desktop or mobile.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Still not sure which account to choose?"
        text="Talk to our team and we’ll help you choose."
        buttonText="Contact Us"
        buttonHref="/contact"
        secondaryText="Open Account"
        secondaryHref={REGISTER_URL}
      />
    </>
  );
}
