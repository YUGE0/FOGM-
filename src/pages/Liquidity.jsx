import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const pillars = [
  { title: "Aggregated liquidity", text: "Tier-1 banks and institutional venues, pooled into one deep order book." },
  { title: "Transparent pass-through", text: "Raw pricing passed straight to your platform, without intervention." },
  { title: "Institutional market depth", text: "High fill rates, tight spreads and low-latency routing across all major asset classes." },
  { title: "Low-latency infrastructure", text: "Co-located matching keeps round-trip execution under 0.1 seconds, measured on our own order flow." },
  { title: "Segregated client funds", text: "Client money is held in segregated accounts with reputable banking partners, separate from the firm's own capital at all times." },
  { title: "24/5 liquidity coverage", text: "Continuous pricing from the Sydney open to the New York close, with dealing support in every session." },
];

const services = [
  { title: "Brokers & white labels", text: "Liquidity and bridge connectivity for brokers who want institutional pricing without building it themselves." },
  { title: "Prop firms & funds", text: "Multi-asset execution with the depth and reporting that funded-trader programmes and systematic strategies need." },
  { title: "Professional traders", text: "Raw spreads, transparent commissions and API access for high-frequency and algorithmic order flow.", navy: true },
];

const coverage = [
  ["01", "Currencies", "Majors, minors and crosses"],
  ["02", "Metals", "Gold, silver and industrial metals"],
  ["03", "Energy", "Crude, Brent and natural gas"],
  ["04", "Indices", "Global cash and futures indices"],
  ["05", "Futures", "Exchange-listed contracts across asset groups"],
  ["06", "Crypto", "Bitcoin, Ethereum and other major coins"],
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
        crumbs={[{ name: "Company", href: "/company/about" }, { name: "Liquidity" }]}
        title="Institutional liquidity & direct pricing."
        description="Direct access to bank-grade execution through our liquidity partners."
      >
        <Link to="/contact" className="btn btn--primary btn-lg" data-fx>
          Contact the desk
        </Link>
        <Link to="/trading/pricing" className="btn btn--ghost btn-lg" data-fx>
          Pricing &amp; Execution
        </Link>
      </PageHero>

      <section className="sec bg-b" style={{ paddingTop: 64, paddingBottom: 64 }}>
        <div className="wrap">
          <div className="grid g4 mt40">
            <div className="vcard stat"><div className="v">0.0 pips</div><div className="k">Raw spreads from</div></div>
            <div className="vcard stat"><div className="v">&lt;0.1s</div><div className="k">Average execution speed</div></div>
            <div className="vcard stat"><div className="v">75+</div><div className="k">Instruments across 5 asset classes</div></div>
            <div className="vcard stat"><div className="v">24/5</div><div className="k">Continuous pricing</div></div>
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">What bank-grade means</div>
          <h2 className="h2">The standards institutions expect.</h2>
          <p className="lead">Liquidity is only as good as the infrastructure behind it. Ours is built to institutional standards.</p>
          <div className="grid g3 mt40">
            {pillars.map((p) => (
              <div className="vcard" key={p.title}>
                <div className="h3">{p.title}</div>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-b">
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Connectivity</div>
            <h2 className="h2">Plug in the way that suits you.</h2>
            <p className="lead">Bridge, FIX or MetaTrader: the same book sits behind each, with the reporting to prove it.</p>
          </div>
          <div className="vcard" style={{ padding: "12px 32px", borderRadius: 32 }}>
            {connectivity.map(([title, text]) => (
              <div className="tick" key={title}>
                <span className="ic">✓</span>
                <div><b>{title}</b><span>{text}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Coverage</div>
          <h2 className="h2">One book, multiple asset classes.</h2>
          <div className="grid g4 mt40">
            {coverage.map(([num, name, detail]) => (
              <div className="vcard" key={name}>
                <div className="mono muted" style={{ fontSize: 13, marginBottom: 14 }}>{num}</div>
                <div className="h3">{name}</div>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">Who we serve</div>
          <h2 className="h2">Built for flow that cannot wait.</h2>
          <div className="grid g3 mt40">
            {services.map((s) => (
              <div className={`vcard${s.navy ? " navy" : ""}`} key={s.title}>
                <div className="h3">{s.title}</div>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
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
