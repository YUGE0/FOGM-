import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";
import TickerTape from "../components/TickerTape";
import { MARKETS, REGISTER_URL } from "../data/site";

/* ---------- helpers ---------- */

// Count-up number that animates when scrolled into view.
function CountUp({ end, decimals = 0, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(end);
      return;
    }
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1500;
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          setVal(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      <span className="unit">{suffix}</span>
    </span>
  );
}

/* ---------- rotating hero instrument ---------- */

const INSTRUMENTS = ["Forex", "Currencies", "Metals", "Energy", "Indices", "Futures"];

/**
 * Cycles through the instruments under the headline. The words are stacked in
 * one grid cell and the slot is sized to whichever word is showing, so it sits
 * tight against "Trade" and the centred line stays balanced. Reduced motion
 * gets the plain comma list instead.
 */
function RotatingInstrument() {
  const [i, setI] = useState(0);
  const [rotate, setRotate] = useState(true);
  const [width, setWidth] = useState(null);
  const words = useRef([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRotate(false);
      return;
    }
    const id = setInterval(() => setI((n) => (n + 1) % INSTRUMENTS.length), 2400);
    return () => clearInterval(id);
  }, []);

  // Measure the active word so the slot can animate to its exact width; also
  // re-measure on resize, since the font size is viewport-relative.
  useLayoutEffect(() => {
    const measure = () => {
      const el = words.current[i];
      if (el) setWidth(el.getBoundingClientRect().width);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [i, rotate]);

  if (!rotate) {
    return (
      <span className="hero__rotate-static" aria-hidden="true">
        {INSTRUMENTS.join(", ")}
      </span>
    );
  }

  return (
    <span
      className="hero__rotate"
      aria-hidden="true"
      style={width ? { width: `${width}px` } : undefined}
    >
      {INSTRUMENTS.map((word, n) => (
        <span
          key={word}
          ref={(el) => (words.current[n] = el)}
          className={`hero__rotate-word ${n === i ? "is-active" : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

/* ---------- bento tiles ---------- */

const bentoTiles = [
  {
    cls: "bento__tile--wide bento__tile--accent",
    big: "CMA",
    title: "Regulated introduction",
    text: "Authorised and regulated by the Capital Markets Authority (CMA) for introducing and promoting financial services.",
  },
  {
    cls: "bento__tile--tall",
    big: "MT5",
    title: "MetaTrader 4 & 5",
    text: "Access global markets via top industry platforms.",
  },
  {
    cls: "",
    big: "MT4",
    title: "MetaTrader 4 & 5",
    text: "Access global markets via top industry platforms.",
  },
  {
    cls: "",
    big: "STP",
    title: "Straight-through processing",
    text: "Seamless order routing backed by STP technology.",
  },
  {
    cls: "",
    big: "10m",
    title: "Instant funding",
    text: "Fast deposits and withdrawals handled securely through partner platforms.",
  },
  {
    cls: "",
    big: "24/7",
    title: "Support around the clock",
    text: "Dedicated assistance whenever markets are moving.",
  },
];

/* ---------- markets tabs ---------- */

const marketOrder = ["currencies", "metals", "energy", "indices", "futures"];

function MarketTabs() {
  const [active, setActive] = useState("currencies");
  const m = MARKETS[active];
  return (
    <div className="mtabs">
      <div className="mtabs__list" role="tablist">
        {marketOrder.map((key, i) => (
          <button
            key={key}
            role="tab"
            aria-selected={active === key}
            className={`mtabs__btn ${active === key ? "mtabs__btn--active" : ""}`}
            onClick={() => setActive(key)}
          >
            <span className="mtabs__btn-name">{MARKETS[key].name}</span>
            <span className="idx">0{i + 1}</span>
          </button>
        ))}
      </div>

      <div className="mtabs__panel" key={active}>
        <div className="mtabs__copy">
          <div className="eyebrow">{m.name}</div>
          <h3>{m.title}</h3>
          <p>{m.intro}</p>

          <dl className="mtabs__stats">
            {m.stats.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mtabs__chips">
            {m.instruments.map((inst) => (
              <span className="mtabs__chip" key={inst}>
                {inst}
              </span>
            ))}
          </div>

          <Link to={`/markets/${active}`} className="link-arrow">
            Explore {m.name} <span className="arr">→</span>
          </Link>
        </div>

      </div>
    </div>
  );
}

/* ---------- page ---------- */

const marqueeWords = ["Currencies", "Metals", "Energy", "Indices", "Futures"];

export default function Home() {
  const words = [...marqueeWords, ...marqueeWords];
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__tag">
            <span className="live-dot" />
            CMA Category 5 Licensed. Regulated Execution Partners
          </div>
          <h1>
            Make Your <span className="accent">Move!</span>
          </h1>
          <p className="hero__sub">
            <span className="sr-only">Trade {INSTRUMENTS.join(", ")}</span>
            <span aria-hidden="true">Trade </span>
            <RotatingInstrument />
          </p>
          <div className="hero__cta">
            <a href={REGISTER_URL} className="btn btn--primary">
              Get Started
            </a>
            <Link to="/trading/accounts" className="btn btn--ghost">
              View Account 
            </Link>
          </div>
          <p className="hero__proof-title">Trading Specifications via Executing Partner</p>
          <ul className="hero__proof">
            <li>
              <span className="hero__proof-value">
                <CountUp end={0.0} decimals={1} suffix=" pips" />
              </span>
              <span className="hero__proof-label">Raw spreads from</span>
            </li>
            <li>
              <span className="hero__proof-value">
                <CountUp end={0.1} decimals={1} prefix="<" suffix="s" />
              </span>
              <span className="hero__proof-label">Average execution</span>
            </li>
            <li>
              <span className="hero__proof-value">
                <CountUp end={75} suffix="+" />
              </span>
              <span className="hero__proof-label">Instruments</span>
            </li>
            <li>
              <span className="hero__proof-value">
                <CountUp end={500} prefix="1:" />
              </span>
              <span className="hero__proof-label">Leverage up to</span>
            </li>
            <li>
              <span className="hero__proof-value">
                MT4<span className="unit">&amp;</span>MT5
              </span>
              <span className="hero__proof-label">Platforms</span>
            </li>
          </ul>
        </div>
        <TickerTape />
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Why FOGM</div>
            <h2>Three decades strong</h2>
            <p>Where experience meets modern trading.</p>
          </div>
          <div className="bento">
            {bentoTiles.map((t) => (
              <div className={`bento__tile ${t.cls}`} key={t.big}>
                <div className="bento__big">{t.big}</div>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The marquee leads this section rather than sitting between two. */}
      <section className="section section--marquee">
        <div className="marquee-giant" aria-hidden="true">
          <div className="marquee-giant__track">
            {words.map((w, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center" }}>
                <span className="marquee-giant__word">{w}</span>
                <span className="marquee-giant__dot" />
              </span>
            ))}
          </div>
        </div>
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Markets</div>
            <h2>Access 5 global asset classes via regulated execution brokers.</h2>
          </div>
          <MarketTabs />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Accounts</div>
            <h2>Explore partner account types</h2>
            <p>Compare account options provided by our regulated execution brokers.</p>
          </div>
          <AccountCards />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Platforms</div>
            <h2>Industry Standard Platforms via Global Execution partners</h2>
            <p>
              Full-power MT4 and MT5 on desktop, web and mobile, provided with lightning-fast
              execution through our global regulated execution partners. Expert Advisors, custom
              indicators, one-click trading and depth of market.
            </p>
            <ul className="checklist">
              <li>Access a range of institutional-grade trading platforms via partner execution</li>
              <li>Direct connection to major financial markets with deep liquidity</li>
              <li>Automated trading with MQL4 / MQL5 and high-speed execution</li>
            </ul>
            <Link to="/platforms/metatrader-5" className="btn btn--primary">
              Explore Platforms
            </Link>
          </div>
          <div className="split__img">
            <img src="/images/mt5-image1.png" alt="MetaTrader 5 platform" />
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Get started</div>
            <h2>Get started in four steps</h2>
          </div>
          <div className="step-flow">
            <div className="step-flow__step">
              <div className="step-flow__num">01</div>
              <h3>Register with partner</h3>
              <p>Submit your details to connect with our partner broker.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">02</div>
              <h3>KYC</h3>
              <p>Upload your proof of identity and address so we can verify you.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">03</div>
              <h3>Fund via partner</h3>
              <p>Fund your trading account directly through our regulated execution partner.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">04</div>
              <h3>Start trading</h3>
              <p>Access global markets and begin trading via the partner execution platform.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--reverse">
          <div>
            <div className="eyebrow">Partnerships</div>
            <h2>Grow with us under CMA Category 5 License</h2>
            <p>
              Seamlessly introduce clients to regulated execution partners under compliant
              promotional provisions, backed by transparent reporting and partner support.
            </p>
            <ul className="checklist">
              <li>Compliant introduction under CMA Category 5 framework</li>
              <li>Transparent referral and revenue share structure</li>
              <li>Dedicated partner support and reporting tools</li>
            </ul>
            <Link to="/partners" className="btn btn--ghost">
              Become a Partner
            </Link>
          </div>
          <div className="split__img">
            <img src="/images/partner-db.png" alt="FOGM partner dashboard" />
          </div>
        </div>
      </section>

      <CtaBand
        kicker="Zero commitment"
        title="See the market from the inside."
        text="Open a free demo with virtual funds, or go live in minutes. Your call."
        buttonText="Open Account"
      />
    </>
  );
}
