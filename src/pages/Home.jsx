import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";
import DotField from "../components/DotField";
import Roll from "../components/Roll";
import TickerTape from "../components/TickerTape";
import { REGISTER_URL } from "../data/site";

const SLIDES = [
  {
    k: "01 — CURRENCIES",
    title: "The world’s largest market, open 24 hours a day, five days a week.",
    text: "Major, minor and exotic pairs on MT4 and MT5, with spreads from 1.2 on Standard and 0.0 on Zero Spread.",
    img: "/images/hero-1.jpg",
    alt: "Trading desk with several screens of live charts at night",
  },
  {
    k: "02 — METALS",
    title: "Gold and silver, priced against the US dollar.",
    text: "A traditional hedge in uncertain markets. Gold spreads from 30 cents on Standard and 5 cents on Raw Spread.",
    img: "/images/hero-2.jpg",
    alt: "Stacked gold and silver bars",
  },
  {
    k: "03 — ENERGY",
    title: "Crude oil and natural gas in one account.",
    text: "Brent, WTI and natural gas — markets moved by supply, geopolitics and the pace of the global economy.",
    img: "/images/hero-3.jpg",
    alt: "Rows of stacked oil barrels on a harbour pier at dusk",
  },
  {
    k: "04 — INDICES & FUTURES",
    title: "Take a view on a whole economy in one position.",
    text: "US, European and Asian benchmarks, plus futures on metals, currencies, indices and energies.",
    img: "/images/hero-4.jpg",
    alt: "Stock exchange floor with ticker displays",
  },
];

const SYM = {
  EURUSD: { n: "EUR/USD", desc: "Euro vs US Dollar", p: 1.15342, d: 5, spr: 0.00012, cs: 100000, mu: 0.0001, ml: "pip" },
  GBPUSD: { n: "GBP/USD", desc: "British Pound vs US Dollar", p: 1.33204, d: 5, spr: 0.00012, cs: 100000, mu: 0.0001, ml: "pip" },
  USDJPY: { n: "USD/JPY", desc: "US Dollar vs Japanese Yen", p: 154.218, d: 3, spr: 0.012, cs: 100000, mu: 0.01, ml: "pip", baseUSD: 1 },
  XAUUSD: { n: "XAU/USD", desc: "Gold vs US Dollar", p: 4676.94, d: 2, spr: 0.3, cs: 100, mu: 1, ml: "$1 move" },
  XAGUSD: { n: "XAG/USD", desc: "Silver vs US Dollar", p: 48.94, d: 3, spr: 0.03, cs: 5000, mu: 0.01, ml: "$0.01 move" },
  USOIL: { n: "WTI Crude", desc: "US crude oil", p: 62.41, d: 2, spr: 0.03, cs: 1000, mu: 0.01, ml: "$0.01 move" },
  UKOIL: { n: "Brent Crude", desc: "North Sea crude oil", p: 66.12, d: 2, spr: 0.03, cs: 1000, mu: 0.01, ml: "$0.01 move" },
  NATGAS: { n: "Natural Gas", desc: "US natural gas", p: 4.312, d: 3, spr: 0.006, cs: 10000, mu: 0.001, ml: "$0.001 move" },
  US500: { n: "US 500", desc: "S&P 500 index", p: 7541.4, d: 1, spr: 0.5, cs: 1, mu: 1, ml: "point" },
  NAS100: { n: "US Tech 100", desc: "Nasdaq 100 index", p: 27989.8, d: 1, spr: 1.5, cs: 1, mu: 1, ml: "point" },
  US30: { n: "Wall Street 30", desc: "Dow Jones 30 index", p: 47852, d: 1, spr: 2.4, cs: 1, mu: 1, ml: "point" },
  GER40: { n: "Germany 40", desc: "DAX 40 index", p: 25823, d: 1, spr: 1.2, cs: 1, mu: 1, ml: "point" },
  GC: { n: "Gold Futures", desc: "COMEX gold, front month", p: 4703.2, d: 1, spr: 0.4, cs: 100, mu: 1, ml: "$1 move" },
  CL: { n: "Crude Oil Futures", desc: "NYMEX WTI, front month", p: 62.58, d: 2, spr: 0.03, cs: 1000, mu: 0.01, ml: "$0.01 move" },
  DX: { n: "US Dollar Index", desc: "Dollar vs a basket of 6", p: 99.12, d: 3, spr: 0.02, cs: 1000, mu: 0.01, ml: "$0.01 move" },
};

const CLASSES = [
  { label: "Currencies", hours: "24/5", syms: ["EURUSD", "GBPUSD", "USDJPY"], href: "/markets/currencies", blurb: "The world’s most liquid market. Trade major and cross currency pairs around the clock, five days a week." },
  { label: "Metals", hours: "Near 24/5", syms: ["XAUUSD", "XAGUSD"], href: "/markets/metals", blurb: "Gold and silver priced against the US dollar, a traditional hedge in uncertain markets. Gold spreads from 30 cents on Standard." },
  { label: "Energy", hours: "Near 24/5", syms: ["USOIL", "UKOIL", "NATGAS"], href: "/markets/energy", blurb: "Crude oil and natural gas — markets driven by supply, geopolitics and the pace of the global economy." },
  { label: "Indices", hours: "Exchange-linked", syms: ["US500", "NAS100", "US30", "GER40"], href: "/markets/indices", blurb: "Take a view on a whole stock market in one position, from the US benchmarks to Germany’s DAX." },
  { label: "Futures", hours: "Exchange-linked", syms: ["GC", "CL", "DX"], href: "/markets/futures", blurb: "Contracts that track exchange-traded futures on gold, crude oil and the US dollar." },
];

const LEV = { std: [50, 100, 200, 500], raw: [50, 100, 200], zero: [50, 100, 200] };
const LOT_CHIPS = [0.01, 0.1, 1, 5];

const PLATFORMS = {
  mt4: {
    name: "MetaTrader 4",
    href: "/platforms/metatrader-4",
    text: "The most widely used retail trading platform. Fast, lightweight and built for automated trading with Expert Advisors.",
    stats: [["9", "Timeframes"], ["30", "Built-in indicators"], ["23", "Analytical objects"]],
    ticks: [
      ["Expert Advisors", "Automate strategies written in MQL4, or use thousands from the community."],
      ["One-click trading", "Open and close positions straight from the chart."],
      ["Desktop, web and mobile", "Your account syncs across every device."],
      ["128-bit encryption", "All traffic between server and terminal is encrypted."],
    ],
  },
  mt5: {
    name: "MetaTrader 5",
    href: "/platforms/metatrader-5",
    text: "The next generation of MetaTrader, with more timeframes, more analysis tools and a built-in economic calendar.",
    stats: [["21", "Timeframes"], ["38", "Built-in indicators"], ["44", "Analytical objects"]],
    ticks: [
      ["Depth of market", "See the liquidity available at each price level."],
      ["Economic calendar", "Track the releases that move markets without leaving the platform."],
      ["MQL5 and strategy tester", "Multi-threaded backtesting for your Expert Advisors."],
      ["Desktop, web and mobile", "Your account syncs across every device."],
    ],
  },
};

const HOME_FAQ = [
  ["Who operates this website?", "This website is owned and operated by Fastone Markets Limited, an International Business Company incorporated in Saint Lucia under Registration Number 2024-00240, with its registered office at Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia."],
  ["What is the minimum deposit?", "The Standard Account starts from a $10 minimum deposit and the Raw Spread Account from $100. The Zero Spread Account has a $1,000 maximum deposit."],
  ["What is the difference between the three accounts?", "Standard has all-inclusive spreads from 1.2, no commission and leverage up to 1:500. Raw Spread has spreads from 0.0 with a $3.5 per side commission and leverage up to 1:200. Zero Spread offers true 0.0 spreads, zero commission and leverage up to 1:200, with negative balance protection."],
  ["Which platforms can I use?", "All accounts are available on MetaTrader 4 and MetaTrader 5, on desktop, web and mobile."],
  ["Do you accept clients from every country?", "No. Fastone Markets Limited does not accept clients from the United Arab Emirates and a number of other jurisdictions. See the full list of restricted countries on our Legal & Documents page."],
  ["Can I lose money?", "Yes. Leveraged trading carries a high level of risk and you may lose all of your invested capital. Use the calculator to understand your margin and exposure before you place a trade, and read the Risk Disclosure Notice."],
];

const GUIDES = [
  ["/education/trading-101", "Trading 101", "CFDs, shares, indices, forex, commodities and margin, explained."],
  ["/education/risk-guide", "Your Risk Guide", "The risks of trading and the tools that help you manage them."],
  ["/education/trading-strategies-101", "Trading Strategies 101", "Day trading, swing, scalping, trend following and position trading."],
  ["/education/trading-psychology", "Trading Psychology", "Discipline, patience and managing emotion when markets move."],
];

const STEPS = [
  ["01", "Open account", "Register using your full name, email and password."],
  ["02", "Verify your identity", "Upload your proof of identity and address so we can verify you."],
  ["03", "Fund your account", "Deposit from $10. See Deposits & Withdrawals for methods."],
  ["04", "Trade on MT4 or MT5", "Log in with your account details on desktop, web or mobile."],
];

function usd(x) {
  return "$" + x.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function Hero() {
  const rootRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const sec = rootRef.current;
    if (!sec) return;
    const slides = [...sec.querySelectorAll("[data-story-slide]")];
    const texts = [...sec.querySelectorAll("[data-story-text]")];
    const bars = [...sec.querySelectorAll("[data-story-bar]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SECS = 6000;
    let cur = 0;
    let timer = 0;
    let paused = false;
    let visible = true;
    let gen = 0;

    const textPaint = (i) => {
      texts.forEach((el, idx) => {
        const on = idx === i;
        el.style.transition = on
          ? "opacity .5s ease .35s, transform .9s cubic-bezier(.22,1,.36,1)"
          : "opacity .35s ease, transform .6s cubic-bezier(.22,1,.36,1)";
        el.style.opacity = on ? "1" : "0";
        el.style.transform = on ? "translateY(0)" : `translateY(${idx < i ? -24 : 24}px)`;
      });
      if (countRef.current) countRef.current.textContent = `${String(i + 1).padStart(2, "0")} / 04`;
    };

    const fill = (i) => {
      bars.forEach((bar, idx) => {
        const inner = bar.firstElementChild;
        inner.getAnimations?.().forEach((a) => a.cancel());
        if (idx < i) inner.style.transform = "scaleX(1)";
        else if (idx === i && !reduce && !paused && visible) {
          inner.style.transform = "scaleX(0)";
          inner.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
            duration: SECS,
            easing: "linear",
            fill: "forwards",
          });
        } else inner.style.transform = idx === i ? "scaleX(1)" : "scaleX(0)";
      });
    };

    const go = (d) => {
      const next = (cur + d + slides.length) % slides.length;
      const token = ++gen;
      const incoming = slides[next];
      const outgoing = slides[cur];
      if (!reduce && incoming !== outgoing) {
        const fromRight = d > 0;
        incoming.style.zIndex = "2";
        outgoing.style.zIndex = "1";
        incoming.style.opacity = "1";
        incoming.style.clipPath = fromRight ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
        incoming.animate([{ clipPath: incoming.style.clipPath }, { clipPath: "inset(0)" }], {
          duration: 1250,
          easing: "cubic-bezier(.76,0,.24,1)",
          fill: "forwards",
        });
        outgoing.animate(
          [
            { transform: "translateX(0)", filter: "brightness(1)" },
            { transform: `translateX(${fromRight ? "-12%" : "12%"})`, filter: "brightness(.35)" },
          ],
          { duration: 1250, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }
        );
        const img = incoming.querySelector("img");
        img?.animate(
          [
            { transform: `scale(1.25) translateX(${fromRight ? "8%" : "-8%"})` },
            { transform: "scale(1.04) translateX(0)" },
          ],
          { duration: 1750, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" }
        );
        window.setTimeout(() => {
          if (token !== gen) return;
          slides.forEach((s, idx) => {
            const on = idx === next;
            s.style.opacity = on ? "1" : "0";
            s.style.clipPath = "none";
            s.style.transform = "none";
            s.style.filter = "none";
            s.style.zIndex = on ? "1" : "0";
          });
        }, 1280);
      } else {
        slides.forEach((s, idx) => {
          s.style.opacity = idx === next ? "1" : "0";
        });
      }
      cur = next;
      textPaint(cur);
      fill(cur);
      schedule();
    };

    const schedule = () => {
      window.clearTimeout(timer);
      if (paused || !visible || reduce) return;
      timer = window.setTimeout(() => go(1), SECS);
    };

    const pauseBars = () => bars.forEach((b) => b.firstElementChild.getAnimations?.().forEach((a) => a.pause()));
    const playBars = () => bars.forEach((b) => b.firstElementChild.getAnimations?.().forEach((a) => a.play()));
    const onEnter = () => {
      paused = true;
      window.clearTimeout(timer);
      pauseBars();
    };
    const onLeave = () => {
      paused = false;
      playBars();
      schedule();
    };

    slides[0].style.opacity = "1";
    textPaint(0);
    fill(0);
    schedule();

    sec.addEventListener("mouseenter", onEnter);
    sec.addEventListener("mouseleave", onLeave);
    const prev = sec.querySelector("[data-story-prev]");
    const nextBtn = sec.querySelector("[data-story-next]");
    const onPrev = () => go(-1);
    const onNext = () => go(1);
    prev?.addEventListener("click", onPrev);
    nextBtn?.addEventListener("click", onNext);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.3;
        if (!visible) {
          window.clearTimeout(timer);
          pauseBars();
        } else if (!paused) {
          playBars();
          schedule();
        }
      },
      { threshold: [0, 0.3, 1] }
    );
    io.observe(sec);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      sec.removeEventListener("mouseenter", onEnter);
      sec.removeEventListener("mouseleave", onLeave);
      prev?.removeEventListener("click", onPrev);
      nextBtn?.removeEventListener("click", onNext);
    };
  }, []);

  return (
    <section className="story" ref={rootRef}>
      <div className="story-in">
        {SLIDES.map((s, n) => (
          <div className={`story-slide ${n === 0 ? "is-on" : ""}`} data-story-slide key={s.img}>
            <img src={s.img} alt={s.alt} />
            <div className="tint" />
            <div className="vig" />
          </div>
        ))}
        <div className="story-copy">
          <div className="wrap">
            <div className="story-stage">
              {SLIDES.map((s, n) => (
                <div className="stext" data-story-text key={s.k} style={{ opacity: n === 0 ? 1 : 0 }}>
                  <div className="k">{s.k}</div>
                  {n === 0 ? <h1>{s.title}</h1> : <h2>{s.title}</h2>}
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="story-controls">
              <div style={{ display: "flex", gap: 8 }}>
                <button className="circ" type="button" aria-label="Previous slide" data-story-prev>←</button>
                <button className="circ" type="button" aria-label="Next slide" data-story-next>→</button>
              </div>
              <div className="bars" aria-hidden="true">
                {SLIDES.map((_, n) => (
                  <div className="bar" data-story-bar key={n}>
                    <div />
                  </div>
                ))}
              </div>
              <span className="story-count" ref={countRef}>01 / 04</span>
              <div className="story-actions">
                <a className="btn btn--primary btn-lg" href={REGISTER_URL} data-fx target="_blank" rel="noopener noreferrer">
                  <Roll>Create Account →</Roll>
                </a>
                <a className="btn btn--ghost btn-lg" href="#calculator" data-fx>
                  <Roll>Try the margin calculator</Roll>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="tape" aria-label="Live market prices from TradingView">
          <TickerTape />
        </div>
      </div>
    </section>
  );
}

function MarketDrum() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const posRef = useRef(null);
  const nameRef = useRef(null);
  const api = useRef(() => {});
  const [front, setFront] = useState(0);
  const market = CLASSES[front];

  useEffect(() => {
    const cards = [...stageRef.current.children];
    const n = CLASSES.length;
    const RY = 165;
    const RZ = 230;
    const D = { a: 0, v: 0, target: 0, raf: 0, front: 0 };
    const mod = (x) => ((x % n) + n) % n;
    const paint = () => {
      cards.forEach((el, idx) => {
        let d = idx - D.a;
        d = ((d % n) + n * 1.5) % n - n / 2;
        const th = (d * 2 * Math.PI) / n;
        const c = Math.cos(th);
        const y = Math.sin(th) * RY;
        const z = (c - 1) * RZ;
        const blur = Math.max(0, 1 - c) * 4.5;
        const isFront = Math.abs(d) < 0.5;
        el.style.transform = `translate(-50%,-50%) translate3d(0,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${((-th * 180) / Math.PI * 0.35).toFixed(1)}deg)`;
        el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
        el.style.opacity = (0.25 + (0.75 * (c + 1)) / 2).toFixed(3);
        el.style.zIndex = String(Math.round((c + 1) * 100));
        el.style.borderColor = isFront ? "rgba(126,160,255,.75)" : "rgba(255,255,255,.14)";
        el.style.boxShadow = isFront
          ? "0 24px 60px rgba(23,71,230,.45),0 0 0 1px rgba(126,160,255,.4)"
          : "0 20px 40px rgba(0,0,0,.25)";
      });
      const f = mod(Math.round(D.a));
      if (f !== D.front) {
        D.front = f;
        setFront(f);
        const name = nameRef.current;
        if (name && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          name.textContent = CLASSES[f].label.toUpperCase();
          name.getAnimations?.().forEach((a) => a.cancel());
          name.animate(
            [
              { opacity: 0, transform: "translate(-50%, 6px)" },
              { opacity: 0.85, transform: "translate(-50%, 0px)", offset: 0.25 },
              { opacity: 0.85, transform: "translate(-50%, 0px)", offset: 0.7 },
              { opacity: 0, transform: "translate(-50%, -4px)" },
            ],
            { duration: 1600, easing: "ease" }
          );
        }
      }
      if (posRef.current) {
        posRef.current.textContent = `${String(D.front + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")} · ${CLASSES[D.front].label}`;
      }
    };
    const springTo = (target, v0 = 0) => {
      cancelAnimationFrame(D.raf);
      D.target = target;
      D.v = v0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        D.a = target;
        paint();
        setFront(mod(target));
        return;
      }
      const k = (2 * Math.PI / 0.5) ** 2;
      const damp = 2 * Math.sqrt(k);
      let last = performance.now();
      const step = (now) => {
        const dt = Math.min(0.032, (now - last) / 1000);
        last = now;
        D.v += (-k * (D.a - target) - damp * D.v) * dt;
        D.a += D.v * dt;
        paint();
        if (Math.abs(D.a - target) < 0.0015 && Math.abs(D.v) < 0.01) {
          D.a = target;
          D.v = 0;
          paint();
          return;
        }
        D.raf = requestAnimationFrame(step);
      };
      D.raf = requestAnimationFrame(step);
    };
    api.current = (dl) => springTo(Math.round(D.target) + dl, D.v);
    paint();
    const onKey = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        api.current(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        api.current(-1);
      }
    };
    const root = rootRef.current;
    root.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(D.raf);
      root.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="grid g2 mt40" style={{ gap: 20, alignItems: "stretch" }}>
      <div className="drum" ref={rootRef} tabIndex={0} role="group" aria-label="Markets. Use the arrow buttons or arrow keys to rotate.">
        <div className="drum-name" ref={nameRef} aria-hidden="true" />
        <div className="drum-stage" ref={stageRef}>
          {CLASSES.map((c) => (
            <div className="drum-card" key={c.label}>
              <div className="dc-top">
                <div className="dc-l">{c.label}</div>
                <div className="dc-c">{c.syms.length} instruments</div>
              </div>
              <div className="dc-list">{c.syms.map((k) => SYM[k].n).join(" · ")}</div>
              <div className="dc-top">
                <span className="dc-h">Hours: {c.hours}</span>
                <span className="dc-c">MT4 · MT5</span>
              </div>
            </div>
          ))}
        </div>
        <div className="drum-foot">
          <span ref={posRef} style={{ fontSize: 12, color: "#9FB2D6" }}>01 / 05 · Currencies</span>
          <div style={{ display: "flex", gap: 6 }}>
            <button className="circ" style={{ width: 40, height: 40, fontSize: 16 }} type="button" aria-label="Previous market" onClick={() => api.current(-1)}>↑</button>
            <button className="circ" style={{ width: 40, height: 40, fontSize: 16 }} type="button" aria-label="Next market" onClick={() => api.current(1)}>↓</button>
          </div>
        </div>
      </div>
      <div className="vcard" style={{ borderRadius: 32, background: "#08132A" }}>
        <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.02em", color: "#fff" }}>{market.label}</div>
        <p>{market.blurb}</p>
        <div className="chips mt16">
          <span className="chip">Hours: {market.hours}</span>
          <span className="chip">MT4 &amp; MT5</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 20 }}>
          {market.syms.map((k) => (
            <div className="drow" key={k}>
              <div>
                <b>{SYM[k].n}</b>
                <span>{SYM[k].desc}</span>
              </div>
              <span>MT4 · MT5</span>
            </div>
          ))}
        </div>
        <Link to={market.href} style={{ display: "inline-block", marginTop: 20, fontWeight: 600 }}>
          Explore {market.label} →
        </Link>
      </div>
    </div>
  );
}

function MarginCalc() {
  const [acc, setAcc] = useState("std");
  const [sym, setSym] = useState("EURUSD");
  const [lots, setLots] = useState(1);
  const [lev, setLev] = useState(500);
  const [drag, setDrag] = useState(false);
  const dragging = useRef(false);
  const sliderRef = useRef(null);

  const levs = LEV[acc];
  const leverage = levs.includes(lev) ? lev : levs[levs.length - 1];
  const s = SYM[sym];
  const notional = s.baseUSD ? lots * s.cs : lots * s.cs * s.p;
  const moveVal = s.baseUSD ? (lots * s.cs * s.mu) / s.p : lots * s.cs * s.mu;
  const cost = acc === "std" ? (s.spr / s.mu) * moveVal : acc === "raw" ? 7 * lots : 0;
  const margin = notional / leverage;
  const lotsLabel = `${lots.toFixed(2)} lot${lots === 1 ? "" : "s"}`;
  const fpos = Math.sqrt((lots - 0.01) / 9.99);
  const size = 18 + 26 * fpos;
  const pct = `${(fpos * 100).toFixed(2)}%`;
  const note = acc === "std" ? "Standard allows up to 1:500" : acc === "raw" ? "Raw Spread allows up to 1:200" : "Zero Spread allows up to 1:200";

  const setFromX = (x) => {
    const r = sliderRef.current.getBoundingClientRect();
    const fr = Math.min(1, Math.max(0, (x - r.left) / r.width));
    setLots(Math.max(0.01, Math.round((0.01 + 9.99 * fr * fr) * 100) / 100));
  };

  return (
    <div className="wrap grid g2" style={{ position: "relative", alignItems: "center" }}>
      <div>
        <div className="eyebrow">Know before you trade</div>
        <h2 className="h2">See your margin and cost in seconds.</h2>
        <p className="lead">Choose an account, a market and a trade size. The numbers update as you change the inputs.</p>
        <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#A3B3D1", marginBottom: 8 }}>Account</div>
            <div className="seg" role="group" aria-label="Account">
              {[["std", "Standard"], ["raw", "Raw Spread"], ["zero", "Zero Spread"]].map(([k, label]) => (
                <button key={k} type="button" className={acc === k ? "on" : ""} onClick={() => setAcc(k)}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="c-sym" style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#A3B3D1", marginBottom: 8 }}>Market</label>
            <select id="c-sym" className="calc-select" value={sym} onChange={(e) => setSym(e.target.value)}>
              {Object.entries(SYM).map(([k, v]) => (
                <option key={k} value={k}>{v.n} — {v.desc}</option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", maxWidth: 360, fontSize: 13, fontWeight: 600, color: "#A3B3D1", marginBottom: 8 }}>
              <span>Trade size</span>
              <span style={{ fontFamily: "Geist Mono, monospace", color: "#EAF0FF" }}>{lotsLabel}</span>
            </div>
            <div
              className="sl"
              ref={sliderRef}
              role="slider"
              tabIndex={0}
              aria-label="Trade size"
              aria-valuemin={0.01}
              aria-valuemax={10}
              aria-valuenow={lots}
              aria-valuetext={lotsLabel}
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); dragging.current = true; setDrag(true); setFromX(e.clientX); }}
              onPointerMove={(e) => { if (dragging.current) setFromX(e.clientX); }}
              onPointerUp={() => { dragging.current = false; setDrag(false); }}
              onPointerCancel={() => { dragging.current = false; setDrag(false); }}
            >
              <div className="sl-track" />
              <div className="sl-fill" style={{ width: pct }} />
              <div className="sl-thumb" style={{ left: pct, width: size, height: size, transform: `translate(-50%,-50%) scale(${drag ? 1.06 : 1})` }} />
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              {LOT_CHIPS.map((n) => (
                <button key={n} type="button" className={`chipbtn ${Math.abs(lots - n) < 0.001 ? "on" : ""}`} onClick={() => setLots(n)}>{n}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#A3B3D1", marginBottom: 8 }}>
              Leverage <span style={{ fontWeight: 500, color: "#8394B5" }}>· {note}</span>
            </div>
            <div className="seg mono" role="group" aria-label="Leverage">
              {levs.map((l) => (
                <button key={l} type="button" className={leverage === l ? "on" : ""} onClick={() => setLev(l)}>1:{l}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="calc-out" aria-live="polite">
        <div style={{ fontSize: 15, color: "#B7C4DE" }}>
          {s.n} at a reference price of <span style={{ fontFamily: "Geist Mono, monospace", color: "#fff" }}>{s.p.toLocaleString("en-US", { minimumFractionDigits: s.d, maximumFractionDigits: s.d })}</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 13, color: "#B7C4DE" }}>Margin required</div>
        <div className="calc-margin">{usd(margin)}</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 24 }}>
          <div className="ostat"><div className="k">Position value</div><div className="v">{usd(notional)}</div></div>
          <div className="ostat"><div className="k">Value per {s.ml}</div><div className="v">{usd(moveVal)}</div></div>
          <div className="ostat"><div className="k">{acc === "raw" ? "Commission ($3.50/side)" : acc === "zero" ? "Spread + commission" : "Spread cost"}</div><div className="v">{usd(cost)}</div></div>
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: "#DCE4F2", margin: "24px 0 0" }}>
          Opening {lotsLabel} of {s.n} controls {usd(notional)}. At 1:{leverage} leverage you set aside {usd(margin)} as margin, and each {s.ml} moves your result by {usd(moveVal)}.
        </p>
        <p style={{ fontSize: 12, lineHeight: 1.5, color: "#8A9BBE", margin: "14px 0 0" }}>
          Illustrative contract sizes and spreads. Your platform shows the exact specification for each instrument.
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [plat, setPlat] = useState("mt4");
  const [openFaq, setOpenFaq] = useState(0);
  const p = PLATFORMS[plat];

  return (
    <>
      <Hero />

      <section className="sec bg-a" id="markets">
        <div className="wrap">
          <div className="eyebrow">What you can trade</div>
          <h2 className="h2">Five markets. One account.</h2>
          <p className="lead">Spin the wheel to pick a market and see the instruments it includes. Every instrument is available on MT4 and MT5.</p>
          <MarketDrum />
        </div>
      </section>

      <section className="sec bg-a" id="calculator" style={{ overflow: "hidden" }}>
        <MarginCalc />
      </section>

      <section className="sec bg-b" id="accounts">
        <div className="wrap-m">
          <div className="center">
            <div className="eyebrow">Make your move</div>
            <h2 className="h2">Explore our account types</h2>
            <p className="lead">Three accounts, all on MT4 and MT5. Choose all-inclusive spreads from $10, raw spreads with a low commission from $100, or true zero spreads with zero commission.</p>
          </div>
          <div className="mt40">
            <AccountCards />
          </div>
        </div>
      </section>

      <section className="sec bg-b" id="platforms">
        <div className="wrap">
          <div className="eyebrow">Platforms</div>
          <h2 className="h2">Trade on MetaTrader 4 and 5.</h2>
          <p className="lead">All accounts work on both platforms, across desktop, web and mobile. Not sure which to pick? Compare them here.</p>
          <div className="seg" role="tablist" style={{ marginTop: 32 }}>
            <button type="button" className={plat === "mt4" ? "on" : ""} role="tab" aria-selected={plat === "mt4"} onClick={() => setPlat("mt4")}>MetaTrader 4</button>
            <button type="button" className={plat === "mt5" ? "on" : ""} role="tab" aria-selected={plat === "mt5"} onClick={() => setPlat("mt5")}>MetaTrader 5</button>
          </div>
          <div className="grid g2" style={{ gap: 20, marginTop: 20 }}>
            <div className="vcard" style={{ borderRadius: 32, padding: 32 }}>
              <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: "-0.03em", color: "#fff" }}>{p.name}</div>
              <p style={{ fontSize: 16 }}>{p.text}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginTop: 24 }}>
                {p.stats.map(([v, k]) => (
                  <div className="pstat" key={k}><div className="v">{v}</div><div className="k">{k}</div></div>
                ))}
              </div>
              <div className="chips" style={{ marginTop: 24 }}>
                <Link className="btn btn--navy" to={p.href} style={{ padding: "11px 18px", fontSize: 14 }}>Explore {plat.toUpperCase()}</Link>
                <a className="btn btn--ghost" href={REGISTER_URL} target="_blank" rel="noopener noreferrer" style={{ padding: "11px 18px", fontSize: 14 }}>Desktop, web &amp; mobile</a>
              </div>
            </div>
            <div className="vcard" style={{ borderRadius: 32, padding: "12px 32px" }}>
              {p.ticks.map(([title, text]) => (
                <div className="tick" key={title}>
                  <span className="ic">✓</span>
                  <div><b>{title}</b><span>{text}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <h2 className="h2" style={{ margin: 0, maxWidth: 640 }}>Start trading in four steps.</h2>
          <div className="grid g4 mt40">
            {STEPS.map(([n, title, text], idx) => (
              <div className={`vcard ${idx === 3 ? "navy" : ""}`} style={{ borderRadius: 28 }} key={n}>
                <div className="num">{n}</div>
                <div style={{ fontSize: 22, fontWeight: 600, marginTop: 28, color: "#fff" }}>{title}</div>
                <p>
                  {n === "03" ? (
                    <>Deposit from $10. See <Link to="/trading/deposits-withdrawals">Deposits &amp; Withdrawals</Link> for methods.</>
                  ) : text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-c fx-host" id="about">
        <div className="fx-glow" aria-hidden="true" />
        <DotField gap={24} a0={0.22} dot="#7EA0FF" hi="#C9D6FF" />
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Who you trade with</div>
            <h2 className="h2">Clear about who we are.</h2>
            <p className="lead">This website is owned and operated by Fastone Markets Limited. Your trades are off-exchange (OTC) contracts executed with us, so please read the Risk Disclosure Notice before you trade.</p>
            <div className="chips" style={{ marginTop: 28 }}>
              <Link className="btn btn--ghost" to="/legal" style={{ padding: "11px 18px", fontSize: 14 }}>Legal &amp; Documents</Link>
              <Link className="btn btn--ghost" to="/legal/risk-warning" style={{ padding: "11px 18px", fontSize: 14 }}>Risk Disclosure Notice</Link>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="vcard glass">
              <div className="eyebrow" style={{ fontSize: 12 }}>International Business Company · Saint Lucia</div>
              <div style={{ fontSize: 20, fontWeight: 600, marginTop: 10, color: "#fff" }}>Fastone Markets Limited</div>
              <p style={{ color: "#B7C4DE" }}>Incorporated in Saint Lucia</p>
              <div style={{ fontFamily: "Geist Mono, monospace", fontSize: 15, marginTop: 14 }}>Registration No. 2024-00240</div>
            </div>
            <div className="vcard glass">
              <div className="eyebrow" style={{ fontSize: 12 }}>Registered office</div>
              <div style={{ fontSize: 20, fontWeight: 600, marginTop: 10, color: "#fff" }}>Rodney Court Building</div>
              <p style={{ color: "#B7C4DE" }}>Ground Floor, Rodney Bay, Gros Islet, Saint Lucia</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-b" id="education">
        <div className="wrap">
          <div className="eyebrow">Education Hub</div>
          <h2 className="h2">Learn the basics before you risk a dollar.</h2>
          <div className="grid g4 mt40">
            {GUIDES.map(([href, title, text]) => (
              <Link className="vcard" to={href} key={href} style={{ borderRadius: 28 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 600, color: "#fff" }}>{title}</div>
                  <p>{text}</p>
                </div>
                <span className="go">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a fx-host" id="faq">
        {/* <DotField gap={26} a0={0.22} dot="#7EA0FF" hi="#C9D6FF" /> */}
        <div className="wrap-s">
          <h2 className="h2 center" style={{ margin: 0 }}>Frequently asked questions</h2>
          <div className="faq mt40">
            {HOME_FAQ.map(([q, a], idx) => (
              <div className={`faq-i ${openFaq === idx ? "open" : ""}`} key={q}>
                <button className="faq-q" type="button" aria-expanded={openFaq === idx} onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}>
                  <span>{q}</span>
                  <span className="pm" aria-hidden="true">+</span>
                </button>
                <div className="faq-a"><div><div className="in">{a}</div></div></div>
              </div>
            ))}
          </div>
          <p className="center" style={{ marginTop: 28 }}>
            <Link to="/faqs" style={{ fontWeight: 600 }}>See all FAQs →</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
