import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import FaqList from "../components/FaqList";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { wrapS } from "../ui";

const FAQ_GROUPS = [
  {
    title: "General",
    items: [
      {
        q: "Who is Fastone Markets?",
        a: "This website is owned and operated by Fastone Markets Limited, an International Business Company. Its registration number and registered office are shown in the footer of every page.",
      },
      {
        q: "What can I trade?",
        a: (
          <p>
            CFDs on currencies, metals, energy, indices, futures and crypto, on MetaTrader 4 and MetaTrader 5. See the{" "}
            <Link to="/#markets">Markets</Link> section for the instruments in each.
          </p>
        ),
      },
      {
        q: "Which countries do you not accept clients from?",
        a: (
          <p>
            Fastone Markets Limited does not provide services to FATF blacklist countries, jurisdictions where it is restricted or prohibited from providing its services, or jurisdictions subject to comprehensive international sanctions. Eligibility is confirmed when you register. See{" "}
            <Link to="/legal#restricted">Service availability</Link> on the Legal &amp; Documents page.
          </p>
        ),
      },
    ],
  },
  {
    title: "Account opening & onboarding",
    items: [
      {
        q: "How do I open an account?",
        a: "Register with your full name, email and password, choose a Standard, Raw Spread or Zero Spread account, complete identity verification and fund your account. You can then log in to MT4 or MT5.",
      },
      {
        q: "How do I complete identity verification (KYC)?",
        a: "Upload a valid proof of identity (such as a passport or national ID) and a recent proof of address through the secure client portal. Your account is activated for trading once these are verified.",
      },
      {
        q: "Where do I place my trades?",
        a: "All trading takes place on MetaTrader 4 or MetaTrader 5, on desktop, web or mobile, using the login details issued for your trading account.",
      },
    ],
  },
  {
    title: "Deposits, withdrawals & client funds",
    items: [
      {
        q: "How do I deposit?",
        a: (
          <p>
            Log in to the client portal and choose bank transfer (GBP, USD, EUR, MUR), Visa or Mastercard, Skrill or USDT. Deposits are credited instantly. See{" "}
            <Link to="/trading/deposits-withdrawals">Deposits &amp; Withdrawals</Link>.
          </p>
        ),
      },
      {
        q: "How do I request a withdrawal?",
        a: "Submit a withdrawal request through your client portal. Valid requests are typically processed within 10 minutes and paid to your registered bank account or original payment method. Funds are only paid to accounts held in your own name.",
      },
      {
        q: "How are my funds held?",
        a: (
          <p>
            Customer funds are segregated from the company's own funds and maintained in a segregated client account. Because your transactions are off-exchange, please read section 7 (Collateral) of the{" "}
            <Link to="/legal/risk-warning">Risk Disclosure Notice</Link> to understand how deposited funds are treated.
          </p>
        ),
      },
    ],
  },
  {
    title: "Fees, pricing & support",
    items: [
      {
        q: "What does it cost to trade?",
        a: "Standard: no commission, spreads from 1.2. Raw Spread: spreads from 0.0 with a $3.5 per side commission. Zero Spread: 0.0 spreads and zero commission. Overnight financing (swap) may apply to positions held overnight.",
      },
      {
        q: "What is the minimum deposit?",
        a: "Standard from $10 and Raw Spread from $100. The Zero Spread account has a $1,000 maximum deposit.",
      },
      {
        q: "How do I contact support?",
        a: (
          <p>
            Email <a href="mailto:support@fogm.com">support@fogm.com</a> or use the form on the <Link to="/contact">Contact Us</Link> page. Support is available 24 hours a day, Monday to Friday.
          </p>
        ),
      },
    ],
  },
  {
    title: "Complaints & risk",
    items: [
      {
        q: "How do I make a complaint?",
        a: (
          <p>
            Use the form on our <Link to="/complaints">Complaints</Link> page. We will respond to your complaint within 1 day.
          </p>
        ),
      },
      {
        q: "Financial risk warning",
        a: (
          <p>
            Trading leveraged over-the-counter (OTC) products, including Contracts for Differences (CFDs) and rolling spot foreign exchange contracts, carries a high level of risk to your capital and may not be suitable for all investors. Leverage can work both to your advantage and disadvantage, and you may lose all of your invested capital. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite, and read our full{" "}
            <Link to="/legal/risk-warning">Risk Disclosure Notice</Link> and Client Agreement. Do not invest money you cannot afford to lose.
          </p>
        ),
      },
    ],
  },
];

export default function Faqs() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "FAQs" }]}
        title="Frequently asked questions."
        description="Answers about onboarding, client funds, fees and support, plus complaints and risk disclosures."
      >
        <Btn to="/contact" size="lg">Contact Us</Btn>
        <Btn to="/legal" variant="ghost" size="lg">Legal &amp; Documents</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 pt-[104px] pb-24" data-tone="b">
        <div className={wrapS}>
          {FAQ_GROUPS.map((g, i) => (
            <FaqList key={g.title} title={g.title} items={g.items} openFirst={i === 0} />
          ))}
        </div>
      </section>

      <CtaBand
        title="Didn't find your answer?"
        text="Email us at support@fogm.com or send a message from our Contact Us page."
        buttonText="Contact Us"
        buttonHref="/contact"
        secondaryText="Email us"
        secondaryHref="mailto:support@fogm.com"
      />
    </>
  );
}
