import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { card, cardA, cardNavy, cardP, cx, eyebrow, grid2, grid3, grid4, h2, h3, lead, wrap } from "../ui";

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
        <Btn to="/contact" size="lg">Contact the desk</Btn>
        <Btn to="/trading/pricing" variant="ghost" size="lg">Pricing &amp; Execution</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-16" data-tone="b">
        <div className={wrap}>
          <div className={cx(grid4, "mt-10")}>
            {[
              ["0.0 pips", "Raw spreads from"],
              ["<0.1s", "Average execution speed"],
              ["75+", "Instruments across 5 asset classes"],
              ["24/5", "Continuous pricing"],
            ].map(([value, label]) => (
              <div className={card} key={label} data-reveal>
                <div className="font-mono text-[clamp(32px,4vw,44px)] font-semibold tracking-[-0.04em] text-white">{value}</div>
                <div className="mt-1.5 text-[14px] leading-[1.45] text-[#a3b3d1]">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>What bank-grade means</div>
          <h2 className={h2} data-reveal>The standards institutions expect.</h2>
          <p className={lead} data-reveal>Liquidity is only as good as the infrastructure behind it. Ours is built to institutional standards.</p>
          <div className={cx(grid3, "mt-10")}>
            {pillars.map((p) => (
              <div className={cardA} key={p.title} data-reveal>
                <div className={h3}>{p.title}</div>
                <p className={cardP}>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={cx(wrap, grid2, "items-start")}>
          <div>
            <div className={eyebrow} data-reveal>Connectivity</div>
            <h2 className={h2} data-reveal>Plug in the way that suits you.</h2>
            <p className={lead} data-reveal>Bridge, FIX or MetaTrader: the same book sits behind each, with the reporting to prove it.</p>
          </div>
          <div className={cx(card, "rounded-[32px] px-8 py-3")} data-reveal>
            {connectivity.map(([title, text]) => (
              <div className="flex gap-4 border-b border-white/[0.07] py-[18px] last:border-b-0" key={title}>
                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[10px] bg-[rgba(23,71,230,0.16)] text-[14px] font-bold text-[#7ea0ff]">✓</span>
                <div>
                  <b className="block text-[16px] text-white">{title}</b>
                  <span className="mt-1 block text-[14px] leading-[1.55] text-[#a3b3d1]">{text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Coverage</div>
          <h2 className={h2} data-reveal>One book, multiple asset classes.</h2>
          <div className={cx(grid4, "mt-10")}>
            {coverage.map(([n, name, detail]) => (
              <div className={cardA} key={name} data-reveal>
                <div className="mb-3.5 font-mono text-[13px] text-[#a3b3d1]">{n}</div>
                <div className={h3}>{name}</div>
                <p className={cardP}>{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Who we serve</div>
          <h2 className={h2} data-reveal>Built for flow that cannot wait.</h2>
          <div className={cx(grid3, "mt-10")}>
            {services.map((s) => (
              <div className={s.navy ? cardNavy : card} key={s.title} data-reveal>
                <div className={h3}>{s.title}</div>
                <p className={cx(cardP, s.navy && "text-[#c3cfe6]")}>{s.text}</p>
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
