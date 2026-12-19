import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const pillars = [
  {
    title: "Aggregated liquidity",
    text: "Tier-1 banks and institutional venues, pooled into one deep order book.",
  },
  {
    title: "Transparent pass-through",
    text: "Raw pricing passed straight to your platform, without intervention.",
  },
  {
    title: "Institutional market depth",
    text: "High fill rates, tight spreads and low-latency routing across all major asset classes.",
  },
  {
    title: "Low-latency infrastructure",
    text: "Co-located matching keeps round-trip execution under 0.1 seconds, measured on our own order flow.",
  },
  {
    title: "Segregated client funds",
    text: "Client money is held in segregated accounts with reputable banking partners, separate from the firm's own capital at all times.",
  },
  {
    title: "24/5 liquidity coverage",
    text: "Continuous pricing from the Sydney open to the New York close, with dealing support in every session.",
  },
];

const services = [
  {
    title: "Brokers & white labels",
    text: "Liquidity and bridge connectivity for brokers who want institutional pricing without building it themselves.",
  },
  {
    title: "Prop firms & funds",
    text: "Multi-asset execution with the depth and reporting that funded-trader programmes and systematic strategies need.",
  },
  {
    title: "Professional traders",
    text: "Raw spreads, transparent commissions and API access for high-frequency and algorithmic order flow.",
  },
];

const coverage = [
  ["Currencies", "Majors, minors and crosses"],
  ["Metals", "Gold, silver and industrial metals"],
  ["Energy", "Crude, Brent and natural gas"],
  ["Indices", "Global cash and futures indices"],
  ["Futures", "Exchange-listed contracts across asset groups"],
  ["Crypto", "Bitcoin, Ethereum and other major coins"],
];

const connectivity = [
  ["FIX 4.4 API", "Direct order routing and market data."],
  ["MT4 and MT5 bridge", "Connectivity with configurable mark-up."],
  ["Aggregated depth of market", "Full order-book visibility."],
  ["Real-time reporting", "Position, exposure and settlement reporting."],
];

export default function Liquidity() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Liquidity" }]}
        title="Institutional liquidity & direct pricing."
        description="Direct access to bank-grade execution through our liquidity partners."
        watermark="Liquidity"
      >
        <Link to="/contact" className="btn btn--primary">
          Contact the desk
        </Link>
        <Link to="/trading/pricing" className="btn btn--ghost">
          Pricing &amp; Execution
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="stats">
            <div className="stat">
              <h3>0.0<span className="unit"> pips</span></h3>
              <p>Raw spreads from</p>
            </div>
            <div className="stat">
              <h3>&lt;0.1<span className="unit">s</span></h3>
              <p>Average execution speed</p>
            </div>
            <div className="stat">
              <h3>75<span className="unit">+</span></h3>
              <p>Instruments across 5 asset classes</p>
            </div>
            <div className="stat">
              <h3>24/5</h3>
              <p>Continuous pricing</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What bank-grade means</span>
            <h2>The standards institutions expect.</h2>
            <p>
              Liquidity is only as good as the infrastructure behind it. Ours is built to institutional standards.
            </p>
          </div>
          <div className="feature-grid">
            {pillars.map((p) => (
              <div className="feature-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Connectivity</span>
            <h2>Plug in the way that suits you.</h2>
            <p>
              Bridge, FIX or MetaTrader: the same book sits behind each, with the reporting to prove it.
            </p>
          </div>
          <div className="feature-grid">
            {connectivity.map(([title, text]) => (
              <div className="feature-card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <Link to="/trading/pricing" className="btn btn--ghost">
            See pricing &amp; execution
          </Link>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Coverage</span>
            <h2>One book, multiple asset classes.</h2>
          </div>
          <div className="article-rows">
            {coverage.map(([name, detail], i) => (
              <div className="article-row" key={name}>
                <span className="article-row__idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="article-row__body">
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who we serve</span>
            <h2>Built for flow that cannot wait.</h2>
          </div>
          <div className="feature-grid">
            {services.map((s) => (
              <div className="feature-card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Liquidity desk"
        title="Let's talk about your flow."
        text="Tell us what you trade and how you route it. We’ll build the setup around it."
        buttonText="Contact the desk"
        buttonHref="/contact"
        secondaryText="Pricing & Execution"
        secondaryHref="/trading/pricing"
      />
    </>
  );
}
