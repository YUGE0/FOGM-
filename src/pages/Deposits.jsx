import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const methods = [
  {
    name: "Bank Transfer",
    note: "GBP / USD / EUR / MUR",
    text: "Remit funds directly to the FOGM bank account, or transfer via Telegraphic Transfer (TT) and upload the details after logging in.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 8l9-5 9 5z" />
      </svg>
    ),
  },
  {
    name: "Credit Card",
    note: "Visa & Mastercard",
    text: "Fund your account instantly with a credit or debit card registered in your own name.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
      </svg>
    ),
  },
  {
    name: "Skrill",
    note: "E-wallet",
    text: "Deposit and withdraw using your Skrill e-wallet for fast, convenient transfers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.2 1.7 3 2c1.8.3 3 .8 3 2s-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5" />
      </svg>
    ),
  },
  {
    name: "USDT",
    note: "Crypto (Tether)",
    text: "Fund your account with USDT for fast settlement without traditional banking hours.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M7.5 8h9M12 8v8" />
      </svg>
    ),
  },
];

const points = [
  {
    title: "Instant deposits",
    text: "Deposits are credited instantly, so you can fund an account and take a position straight away.",
  },
  {
    title: "Withdrawals in 10 minutes",
    text: "Withdrawals are typically processed within 10 minutes of receiving a valid request.",
  },
  {
    title: "Your own account only",
    text: "Funds are accepted only from bank accounts registered with us and held in your own name — no third-party payments, in or out.",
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
        title="Deposits & withdrawals"
        description="Fast, simple funding in USD, EUR, GBP, and MUR. Deposit securely into segregated client accounts with our regulated partners—enjoy instant deposit processing, with withdrawal requests typically processed within 10 minutes by the executing broker."
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Payment methods</span>
            <h2>Ways to fund your account</h2>
          </div>
          <div className="feature-grid">
            {methods.map((m) => (
              <div key={m.name} className="feature-card">
                <div className="feature-card__icon">{m.icon}</div>
                <h3>{m.name}</h3>
                <p className="method-note">{m.note}</p>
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
            <h2>Processing times &amp; policies</h2>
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
            <a href="mailto:Support@fogm.com">Support@fogm.com</a>.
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
