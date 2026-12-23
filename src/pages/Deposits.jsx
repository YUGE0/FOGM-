import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { LOGIN_URL, REGISTER_URL } from "../data/site";
import { card, cardA, cardP, cx, eyebrow, grid4, h2, h3, wrap } from "../ui";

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
        <Btn href={LOGIN_URL} size="lg">Log in to deposit</Btn>
        <Btn href={REGISTER_URL} variant="ghost" size="lg">Open an Account</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Payment methods</div>
          <h2 className={h2} data-reveal>Ways to fund your account.</h2>
          <div className={cx(grid4, "mt-10")}>
            {methods.map((m) => (
              <div key={m.name} className={card} data-reveal>
                <div className="mb-3.5 font-mono text-[13px] text-[#a3b3d1]">{m.note}</div>
                <div className={h3}>{m.name}</div>
                <p className={cardP}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Good to know</div>
          <h2 className={h2} data-reveal>Processing times &amp; policies.</h2>
          <div className={cx(grid4, "mt-10")}>
            {points.map((p) => (
              <div key={p.title} className={cardA} data-reveal>
                <div className={h3}>{p.title}</div>
                <p className={cardP}>{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 max-w-[820px] text-[14px] leading-[1.65] text-[#a3b3d1]">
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
