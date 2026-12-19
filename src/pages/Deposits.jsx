import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { LOGIN_URL, REGISTER_URL } from "../data/site";

const methods = [
  {
    name: "Bank Transfer",
    note: "GBP / USD / EUR / MUR",
    text: "Remit funds directly to our bank account, or transfer via Telegraphic Transfer (TT) and upload the details after logging in.",
  },
  {
    name: "Credit Card",
    note: "Visa & Mastercard",
    text: "Instant funding with a card registered in your own name.",
  },
  {
    name: "Skrill",
    note: "E-wallet",
    text: "Deposit and withdraw with your Skrill e-wallet.",
  },
  {
    name: "USDT",
    note: "Crypto (Tether)",
    text: "Fast settlement in USDT, outside banking hours.",
  },
];

const points = [
  {
    title: "Instant deposits",
    text: "Deposits are credited instantly.",
  },
  {
    title: "Withdrawals in 10 minutes",
    text: "Withdrawals are typically processed within 10 minutes of receiving a valid request.",
  },
  {
    title: "Your own account only",
    text: "Funds are accepted only from bank accounts registered with us and held in your own name. We do not accept or make third-party payments.",
  },
  {
    title: "Segregated client funds",
    text: "All customer funds are segregated from the company's own funds and maintained in a segregated client account.",
  },
];

export default function Deposits() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading" }, { name: "Deposits & Withdrawals" }]}
        title="Fast, simple funding."
        description="Fund in USD, EUR, GBP or MUR. Deposits are instant and withdrawals are typically processed within 10 minutes."
      >
        <a href={LOGIN_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Log in to deposit
        </a>
        <a href={REGISTER_URL} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
          Open an Account
        </a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Payment methods</span>
            <h2>Ways to fund your account.</h2>
          </div>
          <div className="feature-grid">
            {methods.map((m) => (
              <div key={m.name} className="feature-card">
                <p className="method-note">{m.note}</p>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Good to know</span>
            <h2>Processing times &amp; policies.</h2>
          </div>
          <div className="feature-grid">
            {points.map((p) => (
              <div key={p.title} className="feature-card">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <p className="section-footnote">
            Processing periods may be extended due to enhanced due diligence associated with larger
            sums or matters of concern. A conversion rate applies to non-USD currencies. To notify us
            of a transfer, email the remittance slip to{" "}
            <a href="mailto:support@fogm.com">support@fogm.com</a>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready to fund your account?"
        text="Log in to the client portal to deposit, or open an account in minutes."
        buttonText="Open an Account"
      />
    </>
  );
}
