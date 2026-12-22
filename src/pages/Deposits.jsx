import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { LOGIN_URL, REGISTER_URL } from "../data/site";

const methods = [
  { name: "Bank Transfer", note: "GBP / USD / EUR / MUR", text: "Remit funds directly to our bank account, or transfer via Telegraphic Transfer (TT) and upload the details after logging in." },
  { name: "Credit Card", note: "Visa & Mastercard", text: "Instant funding with a card registered in your own name." },
  { name: "Skrill", note: "E-wallet", text: "Deposit and withdraw with your Skrill e-wallet." },
  { name: "USDT", note: "Crypto (Tether)", text: "Fast settlement in USDT, outside banking hours." },
];

const points = [
  { title: "Instant deposits", text: "Deposits are credited instantly." },
  { title: "Withdrawals in 10 minutes", text: "Withdrawals are typically processed within 10 minutes of receiving a valid request." },
  { title: "Your own account only", text: "Funds are accepted only from bank accounts registered with us and held in your own name. We do not accept or make third-party payments." },
  { title: "Segregated client funds", text: "All customer funds are segregated from the company's own funds and maintained in a segregated client account." },
];

export default function Deposits() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading", href: "/trading/accounts" }, { name: "Deposits & Withdrawals" }]}
        title="Fast, simple funding."
        description="Fund in USD, EUR, GBP or MUR. Deposits are instant and withdrawals are typically processed within 10 minutes."
      >
        <a href={LOGIN_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Log in to deposit
        </a>
        <a href={REGISTER_URL} className="btn btn--ghost btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open an Account
        </a>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">Payment methods</div>
          <h2 className="h2">Ways to fund your account.</h2>
          <div className="grid g4 mt40">
            {methods.map((m) => (
              <div key={m.name} className="vcard">
                <div className="mono muted" style={{ fontSize: 13, marginBottom: 14 }}>{m.note}</div>
                <div className="h3">{m.name}</div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Good to know</div>
          <h2 className="h2">Processing times &amp; policies.</h2>
          <div className="grid g4 mt40">
            {points.map((p) => (
              <div key={p.title} className="vcard">
                <div className="h3">{p.title}</div>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
          <p className="muted" style={{ fontSize: 14, lineHeight: 1.65, marginTop: 28, maxWidth: 820 }}>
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
      />
    </>
  );
}
