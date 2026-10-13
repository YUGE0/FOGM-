import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const stats = [
  { value: "98%", label: "of trades executed in less than 0.1 seconds" },
  { value: "99.5%", label: "of orders filled at the requested price" },
  { value: "99.9%", label: "of market orders executed instantly" },
  { value: "99%+", label: "uptime for a seamless trading experience" },
];

const advantages = [
  {
    title: "Lightning-fast execution",
    text: "Over 98% of trades executed in less than 0.1 seconds — doesn't get FASTer than this.",
  },
  {
    title: "No slippage, no stress",
    text: "99.5% of orders filled at the requested price, backed by deep liquidity.",
  },
  {
    title: "Trade with confidence",
    text: "100% transparency and no hidden fees — what you see is what you pay.",
  },
  {
    title: "Always in control",
    text: "99.9% of market orders executed instantly, with pinpoint accuracy.",
  },
  {
    title: "Uninterrupted trading",
    text: "Over 99% uptime keeps you connected to the markets when it matters.",
  },
  {
    title: "Trusted reliability",
    text: "No delays, no surprises — just flawless trade execution every time.",
  },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading" }, { name: "Pricing & Execution" }]}
        title="NDD execution Through Our Execution Partners"
        description="Deep liquidity, the best possible prices, and ultra-fast precise execution. No dealing desk your orders go straight to the market."
      />

      <section className="section section--soft">
        <div className="container">
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <h3>{s.value}</h3>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Your strategy, your terms</h2>
          </div>
          <div className="feature-grid">
            {advantages.map((a) => (
              <div className="feature-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Start trading now" text="Open an account and experience NDD execution for yourself." />
    </>
  );
}
