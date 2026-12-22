import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const stats = [
  { value: "98%", label: "of trades executed in less than 0.1 seconds" },
  { value: "99.5%", label: "of orders filled at the requested price" },
  { value: "99.9%", label: "of market orders executed instantly" },
  { value: "99%+", label: "platform uptime" },
];

const advantages = [
  { title: "Fast execution", text: "Over 98% of trades executed in less than 0.1 seconds." },
  { title: "Filled at your price", text: "99.5% of orders filled at the requested price, backed by deep liquidity." },
  { title: "Trade with confidence", text: "No hidden fees. What you see is what you pay." },
  { title: "Always in control", text: "99.9% of market orders executed instantly." },
  { title: "Uninterrupted trading", text: "Over 99% uptime." },
  { title: "Trusted reliability", text: "Consistent execution on every order." },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading", href: "/trading/accounts" }, { name: "Pricing & Execution" }]}
        title="No dealing desk. Straight to the market."
        description="Deep liquidity and fast, precise execution. Your orders go straight to the market."
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open Account
        </a>
        <Link to="/contact" className="btn btn--ghost btn-lg" data-fx>
          Contact Us
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">Execution in numbers</div>
          <h2 className="h2">Built for speed and accuracy.</h2>
          <div className="grid g4 mt40">
            {stats.map((s) => (
              <div className="vcard stat" key={s.label}>
                <div className="v">{s.value}</div>
                <div className="k">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Execution</div>
          <h2 className="h2">What NDD execution means for you.</h2>
          <div className="grid g3 mt40">
            {advantages.map((a) => (
              <div className="vcard" key={a.title}>
                <div className="h3">{a.title}</div>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start trading now"
        text="Open an account and trade with NDD execution."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
