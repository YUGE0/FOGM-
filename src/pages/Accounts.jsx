import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

export default function Accounts() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading", href: "/trading/accounts" }, { name: "Accounts" }]}
        title="Compare our trading accounts."
        description="Three account types for different ways of trading, backed by top-tier liquidity."
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open Account
        </a>
        <Link to="/#calculator" className="btn btn--ghost btn-lg" data-fx>
          Margin calculator
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap-m">
          <div className="center">
            <div className="eyebrow">Accounts</div>
            <h2 className="h2">Three accounts. One for every style.</h2>
            <p className="lead">All accounts trade on MT4 and MT5, with a 0.01 lot minimum trade size.</p>
          </div>
          <div className="mt40">
            <AccountCards />
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">How to get started</div>
          <h2 className="h2">Four steps from sign-up to your first trade.</h2>
          <p className="lead">Sign up, verify, fund and trade.</p>
          <div className="grid g4 mt40">
            <div className="vcard" style={{ borderRadius: 28 }}><div className="num">01</div><div className="h3" style={{ marginTop: 28 }}>Open account</div><p>Sign up with your name, email and password.</p></div>
            <div className="vcard" style={{ borderRadius: 28 }}><div className="num">02</div><div className="h3" style={{ marginTop: 28 }}>KYC</div><p>Upload proof of identity and address.</p></div>
            <div className="vcard" style={{ borderRadius: 28 }}><div className="num">03</div><div className="h3" style={{ marginTop: 28 }}>Fund</div><p>Fund your account by bank transfer, card, Skrill or USDT.</p></div>
            <div className="vcard navy" style={{ borderRadius: 28 }}><div className="num">04</div><div className="h3" style={{ marginTop: 28 }}>Start trading</div><p>Place your first trade on desktop or mobile.</p></div>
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
