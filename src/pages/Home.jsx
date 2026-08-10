import { useEffect, useRef, useState } from "react";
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

/* ---------- bento tiles ---------- */

const bentoTiles = [
  {
    cls: "bento__tile--wide bento__tile--accent",
    big: "CMA",
    title: "Regulated where it counts",
    text: "Authorised and regulated by the Capital Markets Authority (CMA) — with every client's funds held in segregated accounts, away from our own.",
  },
  {
    cls: "bento__tile--tall",
    big: "MT5",
    title: "MetaTrader 4 & 5",
    text: "The world's favourite trading platforms on desktop, web and mobile — charts, EAs and one-click trading, always in sync.",
  },
  {
    cls: "",
    big: "NDD",
    title: "No dealing desk",
    text: "Your orders go straight to the market. No requotes, no conflict of interest.",
  },
  {
    cls: "",
    big: "STP",
    title: "Straight-through processing",
    text: "Execution integrity backed by STP technology and deep liquidity.",
  },
  {
    cls: "",
    big: "10m",
    title: "Instant funding",
    text: "Instant deposits, with withdrawals typically processed within 10 minutes.",
  },
  {
    cls: "",
    big: "24/7",
    title: "Humans, around the clock",
    text: "Real support on chat, phone and email — whenever markets are moving.",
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
            Multi-regulated · FSC &amp; CMA · Est. 2013
          </div>
          <h1>
            Trade the world's markets <br />
            <span className="accent">at full velocity.</span>
          </h1>
          <div className="hero__cta">
            <a href={REGISTER_URL} className="btn btn--primary">
              Open Live Account
            </a>
            <Link to="/trading/accounts" className="btn btn--ghost">
              Compare Accounts
            </Link>
          </div>
          {/* The three claims that used to sit in a sentence, as scannable proof points. */}
          <ul className="hero__proof">
            <li>
              <span className="hero__proof-value">
                0.0<span className="unit">pips</span>
              </span>
              <span className="hero__proof-label">Raw spreads from</span>
            </li>
            <li>
              <span className="hero__proof-value">
                &lt;0.1<span className="unit">s</span>
              </span>
              <span className="hero__proof-label">No-dealing-desk execution</span>
            </li>
            <li>
              <span className="hero__proof-value">
                MT4<span className="unit">&amp;</span>MT5
              </span>
              <span className="hero__proof-label">Platforms traders trust</span>
            </li>
          </ul>
        </div>
        <TickerTape />
      </section>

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

      <section className="section">
        <div className="container">
          <div className="stats">
            <div className="stat">
              <h3>
                <CountUp end={75} suffix="+" />
              </h3>
              <p>Instruments across 5 asset classes</p>
            </div>
            <div className="stat">
              <h3>
                <CountUp end={0.0} decimals={1} suffix=" pips" />
              </h3>
              <p>Raw spreads from</p>
            </div>
            <div className="stat">
              <h3>
                <CountUp end={0.1} decimals={1} prefix="<" suffix="s" />
              </h3>
              <p>Average execution speed</p>
            </div>
            <div className="stat">
              <h3>
                <CountUp end={500} prefix="1:" />
              </h3>
              <p>Maximum leverage</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Why FOGM</div>
            <h2>Built for traders who mean it</h2>
            <p>
              Three decades of bullion and FX heritage, distilled into a broker that gets out of
              your way and lets you trade.
            </p>
          </div>
          <div className="bento">
            {bentoTiles.map((t) => (
              <div className={`bento__tile ${t.cls}`} key={t.title}>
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

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Markets</div>
            <h2>One account. Five asset classes.</h2>
          </div>
          <MarketTabs />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Accounts</div>
            <h2>Pick your trading conditions</h2>
            <p>
              From all-inclusive spreads to true zero — three account types, one fast onboarding.
            </p>
          </div>
          <AccountCards />
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Platforms</div>
            <h2>MetaTrader, exactly how you know it</h2>
            <p>
              Full-power MT4 and MT5 on desktop, web and mobile. Expert Advisors, custom
              indicators, one-click trading and depth of market — synced across every device you
              own.
            </p>
            <ul className="checklist">
              <li>6 order types with instant and market execution</li>
              <li>Automated trading with MQL4 / MQL5 Expert Advisors</li>
              <li>128-bit encrypted connection to our servers</li>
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
            <h2>Live in four steps</h2>
          </div>
          <div className="step-flow">
            <div className="step-flow__step">
              <div className="step-flow__num">01</div>
              <h3>Open account</h3>
              <p>Register with your full name, email and password — it takes a couple of minutes.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">02</div>
              <h3>KYC</h3>
              <p>Upload your proof of identity and address so we can verify you.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">03</div>
              <h3>Fund</h3>
              <p>Deposit by bank transfer, card, Skrill or USDT — credited instantly.</p>
            </div>
            <div className="step-flow__step">
              <div className="step-flow__num">04</div>
              <h3>Start trading</h3>
              <p>Log in to MT4 or MT5 and take your first position on 75+ instruments.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--reverse">
          <div>
            <div className="eyebrow">Partnerships</div>
            <h2>Grow with us as an Introducing Broker</h2>
            <p>
              Bring your network, we bring the infrastructure. Earn up to 75% revenue share with
              transparent, real-time reporting and dedicated partner support.
            </p>
            <ul className="checklist">
              <li>Up to 75% revenue share, paid on time</li>
              <li>Real-time performance dashboard</li>
              <li>Marketing materials and dedicated support</li>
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
