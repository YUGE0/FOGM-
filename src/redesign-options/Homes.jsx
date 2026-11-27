import { useEffect, useRef, useState } from "react";
import { ClassicHome } from "./ClassicHome";
import { PaxosHome } from "./PaxosHome";
import { Link } from "react-router-dom";
import { ACCOUNTS, MARKETS, REGISTER_URL } from "../data/site";
import { PROOF, STEPS, TRUST, WHY } from "./content";
import { useOption } from "./useOption";

const MARKET_KEYS = ["currencies", "metals", "energy", "indices", "futures"];
const ACCOUNT_ORDER = ["zero", "raw-spread", "standard"];

function accountNote(account) {
  const leverage = account.leverage.toLowerCase();
  if (account.id === "standard") {
    return `The spread sits inside the price, and there is no commission. From ${account.deposit}, leverage ${leverage}.`;
  }
  if (account.id === "raw-spread") {
    return `The price is raw, from 0.0. Commission stays separate, at $3.5 per side. Gold from 5 cents, from ${account.deposit}.`;
  }
  return `The two prices meet. Spread 0 and commission 0. Deposit up to ${account.deposit}, leverage ${leverage}.`;
}

function MarketMark({ id }) {
  const pen = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinecap: "round", strokeLinejoin: "round" };
  if (id === "currencies") {
    return (
      <svg viewBox="0 0 72 48" aria-hidden="true">
        <circle {...pen} cx="28" cy="24" r="12" />
        <circle {...pen} cx="44" cy="24" r="12" />
      </svg>
    );
  }
  if (id === "metals") {
    return (
      <svg viewBox="0 0 72 48" aria-hidden="true">
        <ellipse {...pen} cx="36" cy="24" rx="16" ry="16" />
        <ellipse {...pen} cx="36" cy="24" rx="16" ry="6" />
      </svg>
    );
  }
  if (id === "energy") {
    return (
      <svg viewBox="0 0 72 48" aria-hidden="true">
        <path {...pen} d="M8 30c8-12 14-12 22 0s14 12 22 0 14-12 22 0" />
      </svg>
    );
  }
  if (id === "indices") {
    return (
      <svg viewBox="0 0 72 48" aria-hidden="true">
        <path {...pen} d="M16 36 V24 M30 36 V16 M44 36 V22 M58 36 V12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 72 48" aria-hidden="true">
      <path {...pen} d="M14 24 h34 M40 16 l10 8 -10 8" />
    </svg>
  );
}

function AccountMark({ id }) {
  const pen = { fill: "none", stroke: "currentColor", strokeWidth: 1.25, strokeLinejoin: "round", strokeLinecap: "round" };
  if (id === "standard") {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        <path {...pen} d="M110 22 v106" />
        <rect {...pen} x="90" y="40" width="40" height="64" rx="2" />
      </svg>
    );
  }
  if (id === "raw-spread") {
    return (
      <svg viewBox="0 0 220 150" aria-hidden="true">
        <path {...pen} d="M88 22 v106" />
        <rect {...pen} x="72" y="66" width="32" height="14" rx="2" />
        <path {...pen} d="M128 58 v32 M122 64 h12 M122 84 h12" />
        <rect {...pen} x="152" y="62" width="24" height="24" rx="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 150" aria-hidden="true">
      <path {...pen} d="M110 22 v106" />
      <path {...pen} d="M86 75 h48" />
    </svg>
  );
}

export function PublicHome() {
  const { to } = useOption();
  return (
    <>
      <section className="pub-hero">
        <div className="pub-hero__grid">
          <div className="pub-hero__copy">
            <p className="pub-kicker">CMA Category 5</p>
            <h1>Make your move.</h1>
            <p>FOGM introduces you to regulated execution partners. Five markets, on MT4 and MT5, from one account.</p>
            <a className="pub-btn pub-btn--light" href={REGISTER_URL}>Get started</a>
          </div>
          <HeroTrade tile={false} />
        </div>
        <div className="pub-proof">
          {PROOF.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pub-strip">
        <div className="ro-wrap">
          <p>Five markets. One introduction.</p>
          <ul>
            {MARKET_KEYS.map((key) => <li key={key}>{MARKETS[key].name}</li>)}
          </ul>
        </div>
      </section>

      <section className="pub-block">
        <div className="ro-wrap">
          <h2>A clear role, and a direct path onto the platform.</h2>
          <div className="pub-principles">
            {TRUST.slice(0, 3).map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pub-block">
        <div className="ro-wrap">
          <h2 className="pub-lead">
            Five markets.
            <span> One introduction, opened with a regulated execution partner.</span>
          </h2>
          <div className="pub-markets">
            {MARKET_KEYS.map((key) => {
              const market = MARKETS[key];
              return (
                <Link key={key} to={to(`/markets/${key}`)} className={`pub-market${key === "currencies" ? " is-wide" : ""}`}>
                  <MarketMark id={key} />
                  <h3>{market.name}</h3>
                  <p>{market.stats[1][0]} · {market.stats[1][1]}</p>
                  {key === "currencies" && <span>{market.intro}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pub-block pub-accounts">
        <div className="ro-wrap">
          <h2 className="pub-lead">
            Three partner account types.
            <span> Zero Spread leads. Raw Spread and Standard sit beside it.</span>
          </h2>
          <div className="pub-figs">
            {ACCOUNT_ORDER.map((id, index) => {
              const account = ACCOUNTS.find((item) => item.id === id);
              return (
                <article key={account.id} className={account.id === "zero" ? "is-lead" : undefined}>
                  <p className="pub-figs__label">Fig 0.{index + 1}</p>
                  <AccountMark id={account.id} />
                  <h3>{account.name}</h3>
                  <p>{accountNote(account)}</p>
                </article>
              );
            })}
          </div>
          <Link className="pub-more" to={to("/trading/accounts")}>Compare accounts</Link>
        </div>
      </section>

      <section className="pub-block">
        <div className="ro-wrap">
          <h2 className="pub-lead">
            Why FOGM.
            <span> The difference is in the pricing, the platforms and the support around them.</span>
          </h2>
          <div className="pub-why">
            {WHY.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pub-block">
        <div className="ro-wrap">
          <div className="pub-split__copy">
            <p className="pub-kicker">Get started</p>
            <h2>Four steps with the partner.</h2>
          </div>
          <ol className="pub-log">
            {STEPS.map((step) => (
              <li key={step.n}>
                <span>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pub-close">
        <div className="ro-wrap">
          <h2>Open an account.</h2>
          <a className="pub-btn pub-btn--light" href={REGISTER_URL}>Get started</a>
        </div>
      </section>
    </>
  );
}

const PH_TONES = ["blue", "paper", "ink", "lilac"];

function useScrollProgress(ref, enabled) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const next = total <= 0 ? 0 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      setProgress((prev) => (Math.abs(prev - next) < 0.002 ? prev : next));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, enabled]);

  return progress;
}

function bentoSlots(n, width, height) {
  const gap = 14;
  const rowH = (height - gap) / 2;
  if (n === 5) {
    const col = (width - gap * 2) / 3;
    return [
      { left: 0, top: 0, w: col, h: height, tall: true },
      { left: col + gap, top: 0, w: col, h: rowH },
      { left: (col + gap) * 2, top: 0, w: col, h: rowH },
      { left: col + gap, top: rowH + gap, w: col, h: rowH },
      { left: (col + gap) * 2, top: rowH + gap, w: col, h: rowH },
    ];
  }
  const col = (width - gap * 3) / 4;
  const wide = col * 2 + gap;
  return [
    { left: 0, top: 0, w: wide, h: rowH, wide: true },
    { left: wide + gap, top: 0, w: col, h: rowH },
    { left: wide + col + gap * 2, top: 0, w: col, h: rowH },
    { left: 0, top: rowH + gap, w: col, h: rowH },
    { left: col + gap, top: rowH + gap, w: col, h: rowH },
    { left: col * 2 + gap * 2, top: rowH + gap, w: wide, h: rowH, wide: true },
  ];
}

function fanBox(i, n, spread, width, height, hot) {
  const gap = 18;
  const collapsedW = Math.min(860, Math.max(520, width * 0.72));
  const collapsedH = Math.min(500, Math.max(280, height - 8));
  const peek = Math.min(i, 3) * 36;
  const leftCollapsed = Math.max(0, (width - collapsedW) / 2) + peek * (1 - spread);
  const bento = n > 4 ? bentoSlots(n, width, height)[i] : null;
  if (bento) {
    return {
      left: leftCollapsed + (bento.left - leftCollapsed) * spread,
      top: bento.top * spread,
      w: collapsedW + (bento.w - collapsedW) * spread,
      h: collapsedH + (bento.h - collapsedH) * spread,
      tall: bento.tall,
      wide: bento.wide,
    };
  }
  const open = spread > 0.86 && hot >= 0;
  const weight = open ? (i === hot ? 1.75 : 0.78) : 1;
  const sum = open ? 1.75 + 0.78 * (n - 1) : n;
  const expandedW = Math.max(150, (width - gap * (n - 1)) / sum * weight);
  const w = collapsedW + (expandedW - collapsedW) * spread;
  let leftExpanded = 0;
  for (let j = 0; j < i; j += 1) {
    const jw = open ? (j === hot ? 1.75 : 0.78) : 1;
    leftExpanded += (width - gap * (n - 1)) / sum * jw + gap;
  }
  return {
    left: leftCollapsed + (leftExpanded - leftCollapsed) * spread,
    top: 0,
    w,
    h: collapsedH,
  };
}

function CardArt({ name }) {
  if (name === "spread") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M18 34h204" />
        <path className="b" d="M18 78h204" />
        <path className="c" d="M54 56h132" />
      </svg>
    );
  }
  if (name === "gold") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <circle className="a" cx="120" cy="56" r="28" />
        <circle className="b" cx="120" cy="56" r="16" />
        <path className="c" d="M120 38v36M108 50h24" />
      </svg>
    );
  }
  if (name === "energy") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M8 70c28-28 48-28 72 0s48 28 72 0 44-28 80 0" />
        <path className="b" d="M8 86c28-20 48-20 72 0s48 20 72 0 44-20 80 0" />
      </svg>
    );
  }
  if (name === "bars") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <rect className="bar" x="36" y="58" width="28" height="36" rx="6" />
        <rect className="bar" x="78" y="40" width="28" height="54" rx="6" />
        <rect className="bar tall" x="120" y="24" width="28" height="70" rx="6" />
        <rect className="bar" x="162" y="46" width="28" height="48" rx="6" />
      </svg>
    );
  }
  if (name === "curve") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M8 78c40-8 52-46 96-46s52 46 128 28" />
        <path className="b" d="M8 48c48 6 60 40 104 40s60-34 120-18" />
      </svg>
    );
  }
  if (name === "account") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <rect className="a" x="28" y="36" width="70" height="40" rx="20" />
        <rect className="b" x="112" y="36" width="100" height="40" rx="20" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M120 18l48 16v28c0 26-18 40-48 50-30-10-48-24-48-50V34z" />
        <path className="b" d="M104 56l12 12 24-26" />
      </svg>
    );
  }
  if (name === "route") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M28 78h184" />
        <circle className="b" cx="48" cy="78" r="8" />
        <circle className="c" cx="192" cy="40" r="8" />
        <path className="d" d="M48 78C48 40 192 78 192 40" />
      </svg>
    );
  }
  if (name === "drop") {
    return (
      <svg viewBox="0 0 240 110" aria-hidden="true">
        <path className="a" d="M120 18c28 32 40 46 40 62a40 40 0 1 1-80 0c0-16 12-30 40-62z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 110" aria-hidden="true">
      <circle className="a" cx="120" cy="56" r="32" />
      <path className="b" d="M120 38v18l14 8" />
    </svg>
  );
}

function ColorStack({ title, tone, items }) {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const [live, setLive] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [hot, setHot] = useState(-1);
  const progress = useScrollProgress(ref, live);
  const arrive = Math.min(1, progress / 0.24);
  const raw = progress <= 0.24 ? 0 : (progress - 0.24) / 0.76;
  const spread = raw * raw * (3 - 2 * raw);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 981px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setLive(wide.matches && !reduce.matches);
    sync();
    wide.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [live]);

  return (
    <section className={`ph-fan ph-fan--${tone} ${live ? "is-live" : ""} ${items.length > 4 && spread > 0.55 ? "is-bento" : ""}`} data-wash={tone} ref={ref}>
      <div className="ph-fan__pin">
        <h2>{title}</h2>
        <div
          className="ph-fan__stage"
          ref={stageRef}
          style={live ? { transform: `translateY(${(1 - arrive) * 36}px)` } : undefined}
          onMouseLeave={() => setHot(-1)}
        >
          {items.map((item, i) => {
            const place = live && box.w ? fanBox(i, items.length, spread, box.w, box.h, hot) : null;
            return (
              <article
                key={item.title}
                className={`ph-color ph-tone-${PH_TONES[i % PH_TONES.length]} ${spread > 0.97 ? "is-open" : ""} ${hot === i ? "is-hot" : ""} ${place?.tall ? "is-tall" : ""} ${place?.wide ? "is-wide" : ""}`}
                style={place ? {
                  left: `${place.left}px`,
                  top: `${place.top}px`,
                  width: `${place.w}px`,
                  height: `${place.h}px`,
                  zIndex: hot === i ? 5 : items.length - i,
                } : undefined}
                onMouseEnter={() => setHot(i)}
              >
                <div>
                  {item.kicker && <p className="ph-kicker">{item.kicker}</p>}
                  {item.figure && (
                    <p className="ph-figure">
                      {item.figure}
                      {item.unit && <span>{item.unit}</span>}
                    </p>
                  )}
                </div>
                <div className="ph-art"><CardArt name={item.art} /></div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.meta && (
                    <ul className="ph-meta">
                      {item.meta.map((line) => <li key={line}>{line}</li>)}
                    </ul>
                  )}
                  {item.external ? <a href={item.href}>{item.cta}</a> : <Link to={item.href}>{item.cta}</Link>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PH_MARKETS = {
  currencies: { art: "spread", figure: "0.0", unit: "pips", kicker: "Spreads from", text: "Major, minor and exotic pairs, with raw spreads and fast execution." },
  metals: { art: "gold", figure: "5¢", unit: "gold", kicker: "On Raw Spread", text: "Gold, silver, platinum and palladium. Gold spreads from 5 cents on Raw Spread." },
  energy: { art: "energy", figure: "3", unit: "products", kicker: "Spot", text: "Brent, WTI and natural gas, on the same account as the other markets." },
  indices: { art: "bars", figure: "6", unit: "indices", kicker: "US · UK · EU · JP", text: "Including Dow Jones, NASDAQ, FTSE 100 and Nikkei 225." },
  futures: { art: "curve", figure: "4", unit: "groups", kicker: "One account", text: "Metals, currencies, indices and energies, traded as futures from one account." },
};

const PH_WHY = [
  { art: "bars", figure: "75+", unit: "instruments" },
  { art: "spread", figure: "0.0", unit: "raw spreads" },
  { art: "curve", figure: "<0.1s", unit: "execution" },
  { art: "shield", figure: "CMA", unit: "category 5" },
  { art: "account", figure: "MT4", unit: "and MT5" },
  { art: "clock", figure: "24/7", unit: "support" },
];

const PH_STEPS = [
  { art: "account", href: REGISTER_URL, external: true, cta: "Get started" },
  { art: "shield", href: "/trading/accounts", cta: "View accounts" },
  { art: "drop", href: "/trading/deposits-withdrawals", cta: "View deposits" },
  { art: "curve", href: "/platforms/metatrader-5", cta: "View platforms" },
];

const PH_BARS = [
  [28, 52, 58, 22],
  [52, 40, 60, 34],
  [40, 72, 78, 36],
  [72, 58, 80, 50],
];
const PH_LIVE_OPEN = 58;
const PH_TICKS = [58, 64, 70, 66, 76, 84, 80, 90, 86, 96, 92, 102];
const PH_CANDLE_X = [70, 165, 260, 355, 450];

function priceY(price) {
  const top = 12;
  const bottom = 400;
  return top + ((120 - price) / 110) * (bottom - top);
}

function ChartCandle({ x, o, c, h, l, active }) {
  const bodyTop = priceY(Math.max(o, c));
  const bodyH = Math.max(14, Math.abs(priceY(o) - priceY(c)));
  const width = active ? 36 : 30;
  return (
    <g className={active ? "is-live" : undefined} filter="url(#ph-glow)">
      <line x1={x} x2={x} y1={priceY(h)} y2={priceY(l)} stroke="#fff" strokeWidth={active ? 4 : 3} strokeLinecap="round" />
      <rect x={x - width / 2} y={bodyTop} width={width} height={bodyH} rx="3" fill={active ? "#ffffff" : "rgba(255,255,255,0.86)"} />
    </g>
  );
}

function HeroTrade({ tile = true }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setTick((n) => (n + 1) % PH_TICKS.length), 240);
    return () => window.clearInterval(id);
  }, []);

  const seen = PH_TICKS.slice(0, tick + 1);
  const close = PH_TICKS[tick];
  const live = {
    o: PH_LIVE_OPEN,
    c: close,
    h: Math.max(PH_LIVE_OPEN, ...seen),
    l: Math.min(PH_LIVE_OPEN, ...seen),
  };

  return (
    <div className="ph-trade" aria-hidden="true">
      <svg className="ph-trade__svg" viewBox="0 0 560 420">
        <defs>
          <filter id="ph-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {tile && <ellipse cx="360" cy="378" rx="150" ry="14" fill="rgba(190, 210, 255, 0.16)" />}
        {PH_BARS.map((bar, i) => (
          <ChartCandle key={i} x={PH_CANDLE_X[i]} o={bar[0]} c={bar[1]} h={bar[2]} l={bar[3]} />
        ))}
        <ChartCandle x={PH_CANDLE_X[4]} o={live.o} c={live.c} h={live.h} l={live.l} active />
      </svg>
      {tile && (
        <div className="ph-trade__glass">
          <img src="/images/19_FOGM_logo_gradient_transparent.svg" alt="" />
        </div>
      )}
    </div>
  );
}

export function PhantomHome() {
  const { to } = useOption();
  const slotRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const root = document.querySelector(".opt-phantom");
    const sheet = sheetRef.current;
    const slot = slotRef.current;
    if (!root || !sheet || !slot) return undefined;
    let frame = 0;
    let mode = "idle";
    let token = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glide = motion
      ? "none"
      : "left 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), top 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), border-radius 0.32s cubic-bezier(0.2, 0.8, 0.2, 1)";

    const placeIdle = () => {
      sheet.style.transition = "none";
      sheet.style.position = "";
      sheet.style.left = "";
      sheet.style.top = "";
      sheet.style.width = "";
      sheet.style.height = "";
      sheet.style.borderRadius = "";
      sheet.style.visibility = "";
    };
    const coverNow = () => {
      sheet.style.transition = "none";
      sheet.style.visibility = "visible";
      sheet.style.position = "fixed";
      sheet.style.left = "0px";
      sheet.style.top = "0px";
      sheet.style.width = "100%";
      sheet.style.height = "100%";
      sheet.style.borderRadius = "0px";
    };
    const grow = () => {
      const rect = slot.getBoundingClientRect();
      sheet.style.transition = "none";
      sheet.style.visibility = "visible";
      sheet.style.position = "fixed";
      sheet.style.left = `${rect.left}px`;
      sheet.style.top = `${rect.top}px`;
      sheet.style.width = `${rect.width}px`;
      sheet.style.height = `${rect.height}px`;
      sheet.style.borderRadius = "28px";
      sheet.getBoundingClientRect();
      sheet.style.transition = glide;
      sheet.style.left = "0px";
      sheet.style.top = "0px";
      sheet.style.width = "100%";
      sheet.style.height = "100%";
      sheet.style.borderRadius = "0px";
    };
    const pullWhy = () => {
      const why = root.querySelector(".ph-fan");
      if (!why) return;
      const start = window.scrollY;
      const target = Math.max(0, start + why.getBoundingClientRect().top);
      const html = document.documentElement;
      const previous = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      if (motion || target - start < 8) {
        window.scrollTo({ top: target, behavior: "instant" });
        html.style.scrollBehavior = previous;
        return;
      }
      const duration = 640;
      const t0 = performance.now();
      const step = (now) => {
        if (mode === "idle") {
          html.style.scrollBehavior = previous;
          return;
        }
        const t = Math.min(1, (now - t0) / duration);
        const eased = 1 - (1 - t) ** 3;
        window.scrollTo({ top: start + (target - start) * eased, behavior: "instant" });
        if (t < 1) requestAnimationFrame(step);
        else html.style.scrollBehavior = previous;
      };
      requestAnimationFrame(step);
    };
    const shrink = () => {
      const id = ++token;
      const rect = slot.getBoundingClientRect();
      sheet.style.visibility = "visible";
      sheet.style.transition = glide;
      sheet.style.left = `${rect.left}px`;
      sheet.style.top = `${rect.top}px`;
      sheet.style.width = `${rect.width}px`;
      sheet.style.height = `${rect.height}px`;
      sheet.style.borderRadius = "28px";
      window.setTimeout(() => {
        if (mode === "idle" && id === token) placeIdle();
      }, motion ? 0 : 340);
    };

    let lastY = 0;
    let dir = 1;
    const apply = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 1) dir = y > lastY ? 1 : -1;
      lastY = y;

      const line = 96;
      const fans = [...root.querySelectorAll(".ph-fan, .ph-close")];
      let wash = "paper";
      let locked = false;
      fans.forEach((fan) => {
        const rect = fan.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > window.innerHeight * 0.42) {
          wash = fan.dataset.wash || "paper";
          locked = true;
        }
      });
      if (dir > 0) {
        const rising = fans.find((fan) => {
          const top = fan.getBoundingClientRect().top;
          return top > line && top < window.innerHeight * 0.72;
        });
        if (rising) wash = rising.dataset.wash || wash;
      } else if (!locked) {
        let previous = null;
        let previousTop = -Infinity;
        fans.forEach((fan) => {
          const top = fan.getBoundingClientRect().top;
          if (top <= line && top > previousTop) {
            previousTop = top;
            previous = fan;
          }
        });
        if (previous) wash = previous.dataset.wash || wash;
      }

      const whyTop = fans[0] ? fans[0].getBoundingClientRect().top : 9999;
      const atHero = y < 48 && whyTop > window.innerHeight * 0.9;
      const beforeWhy = whyTop > line;

      if (beforeWhy && !atHero) {
        if (mode === "idle") {
          mode = "cover";
          grow();
          pullWhy();
        } else if (mode === "gone") {
          mode = "cover";
          coverNow();
        }
        wash = "white";
      } else if (locked || !beforeWhy) {
        if (mode !== "gone") {
          mode = "gone";
          sheet.style.visibility = "hidden";
        }
      } else if (mode === "cover") {
        mode = "idle";
        shrink();
      } else if (mode !== "idle") {
        mode = "idle";
        placeIdle();
      }

      if (root.dataset.wash !== wash) root.dataset.wash = wash;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.wash;
    };
  }, []);

  return (
    <div className="ph-page">
      <section className="ph-hero">
        <div className="ph-card">
          <div className="ph-copy">
            <p className="ro-kicker">CMA Category 5</p>
            <h1>Make your move.</h1>
            <p className="ph-card__sub">
              FOGM introduces you to regulated execution partners. Five markets, on MT4 and MT5, from one account.
            </p>
            <a className="ro-btn" href={REGISTER_URL}>Get started</a>
          </div>
          <HeroTrade />
        </div>
        <div className="ph-sheet-slot" ref={slotRef}>
          <div className="ph-sheet" ref={sheetRef} />
          <div className="ph-proof">
            {PROOF.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ColorStack
        title="Why FOGM."
        tone="white"
        items={WHY.map((item, i) => ({
          title: item.title,
          text: item.text,
          art: PH_WHY[i].art,
          figure: PH_WHY[i].figure,
          unit: PH_WHY[i].unit,
          href: to("/company/why-fastone"),
          cta: "Why FOGM",
        }))}
      />
      <ColorStack
        title="Five markets on one account."
        tone="blue"
        items={MARKET_KEYS.map((key) => ({
          title: MARKETS[key].name,
          art: PH_MARKETS[key].art,
          figure: PH_MARKETS[key].figure,
          unit: PH_MARKETS[key].unit,
          kicker: PH_MARKETS[key].kicker,
          text: PH_MARKETS[key].text,
          href: to(`/markets/${key}`),
          cta: "View market",
        }))}
      />
      <ColorStack
        title="Explore partner account types"
        tone="violet"
        items={ACCOUNTS.map((account) => ({
          title: account.name,
          art: "account",
          figure: account.spread === "0" ? "0.0" : account.spread.replace(/^From\s/, ""),
          unit: account.spread === "0" ? "spreads" : "spreads from",
          kicker: account.featured ? "Featured" : "Account",
          text: account.tagline,
          meta: [
            `${account.deposit} ${account.depositLabel}`,
            account.commission === "0" ? "Commission 0" : account.commission,
            account.leverage,
          ],
          href: to("/trading/accounts"),
          cta: "View accounts",
        }))}
      />
      <ColorStack
        title="MT4 and MT5."
        tone="navy"
        items={[
          {
            title: "MetaTrader 4",
            art: "bars",
            figure: "MT4",
            kicker: "Platform",
            text: "Trade currency pairs and other CFDs, with Expert Advisors, indicators and one-click trading.",
            href: to("/platforms/metatrader-4"),
            cta: "View MT4",
          },
          {
            title: "MetaTrader 5",
            art: "curve",
            figure: "MT5",
            kicker: "Platform",
            text: "More timeframes and order types, plus an economic calendar, on desktop, web and mobile.",
            href: to("/platforms/metatrader-5"),
            cta: "View MT5",
          },
        ]}
      />
      <ColorStack
        title="Get started in four steps."
        tone="blue"
        items={STEPS.map((step, i) => ({
          title: step.title,
          text: step.text,
          art: PH_STEPS[i].art,
          figure: step.n,
          kicker: "Step",
          href: PH_STEPS[i].external ? PH_STEPS[i].href : to(PH_STEPS[i].href),
          external: PH_STEPS[i].external,
          cta: PH_STEPS[i].cta,
        }))}
      />
      <ColorStack
        title="Who it is for"
        tone="lilac"
        items={POLY_WHO.map(([title, text], i) => ({
          title,
          text,
          art: ["account", "gold", "shield"][i],
          figure: `0${i + 1}`,
          href: i === 2 ? to("/partners") : to("/trading/accounts"),
          cta: i === 2 ? "Partners" : "View accounts",
        }))}
      />
      <section className="ph-close" data-wash="paper">
        <div className="ro-wrap">
          <h2>Open an account.</h2>
          <p>FOGM introduces you to the regulated partner. They hold the account, the funds and the execution.</p>
          <a className="ro-btn ro-btn--solid" href={REGISTER_URL}>Get started</a>
        </div>
      </section>
    </div>
  );
}

function RailIcon({ name }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true };
  if (name === "user") {
    return <svg {...common}><circle cx="12" cy="8" r="3.2" /><path d="M5.5 19.2c1.4-3 3.7-4.4 6.5-4.4s5.1 1.4 6.5 4.4" /></svg>;
  }
  if (name === "desk") {
    return <svg {...common}><rect x="4" y="4" width="16" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>;
  }
  if (name === "card") {
    return <svg {...common}><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>;
  }
  if (name === "id") {
    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="12" r="2" /><path d="M13 10h5M13 14h4" /></svg>;
  }
  if (name === "home") {
    return <svg {...common}><path d="M4 11.5 12 5l8 6.5V20H4z" /><path d="M10 20v-5h4v5" /></svg>;
  }
  if (name === "check") {
    return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="M8.5 12.2 11 14.6 15.5 9.5" /></svg>;
  }
  if (name === "bank") {
    return <svg {...common}><path d="M4 10h16M6 10v7M10 10v7M14 10v7M18 10v7M3 19h18M12 4 3 10h18z" /></svg>;
  }
  if (name === "wallet") {
    return <svg {...common}><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16 14h3" /></svg>;
  }
  if (name === "chart") {
    return <svg {...common}><path d="M4 19V5M4 19h16" /><path d="M8 15l3.2-3.4 2.4 2.2L18 8" /></svg>;
  }
  return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12h8" /></svg>;
}

const START_FLOW = [
  {
    cta: "Get started",
    external: true,
    flow: "join",
    nodes: [
      { tone: "blue", icon: "user", title: "Your details", meta: "Name and email", tag: "YOU" },
      { tone: "violet", icon: "desk", title: "Partner broker", meta: "Regulated desk", tag: "BROKER" },
      { tone: "ink", icon: "card", title: "Account type", meta: "Standard, Raw, Zero", tag: "TYPE" },
    ],
  },
  {
    cta: "View accounts",
    to: "/trading/accounts",
    flow: "through",
    nodes: [
      { tone: "blue", icon: "id", title: "Identity", meta: "Passport or ID", tag: "KYC" },
      { tone: "violet", icon: "home", title: "Address", meta: "Proof of address", tag: "DOC" },
      { tone: "ink", icon: "check", title: "Partner review", meta: "Verified before funding", tag: "CHECK" },
    ],
  },
  {
    cta: "View deposits",
    to: "/trading/deposits-withdrawals",
    flow: "through",
    nodes: [
      { tone: "blue", icon: "card", title: "Card", meta: "Through the partner", tag: "CARD" },
      { tone: "violet", icon: "bank", title: "Bank transfer", meta: "Held by the broker", tag: "BANK" },
      { tone: "ink", icon: "wallet", title: "Your account", meta: "Ready to trade", tag: "FUNDED" },
    ],
  },
  {
    cta: "View platforms",
    to: "/platforms/metatrader-5",
    flow: "split",
    nodes: [
      { tone: "blue", icon: "chart", title: "EURUSD", meta: "Currencies", tag: "FX" },
      { tone: "violet", icon: "chart", title: "XAUUSD", meta: "Gold from 5 cents", tag: "METAL" },
      { tone: "ink", icon: "desk", title: "MT4 and MT5", meta: "Desktop, web, mobile", tag: "PLATFORM" },
    ],
  },
];

function RailFork({ flow }) {
  const join = flow === "join";
  const curves = join
    ? ["M2 32 C72 32 64 110 118 110", "M2 110 H118", "M2 188 C72 188 64 110 118 110"]
    : ["M2 110 C56 110 48 32 118 32", "M2 110 H118", "M2 110 C56 110 48 188 118 188"];
  return (
    <svg className="poly-fork" viewBox="0 0 120 220" aria-hidden="true">
      {curves.map((d) => <path key={d} d={d} />)}
      <circle cx={join ? 118 : 2} cy="110" r="4" />
      <circle cx={join ? 2 : 118} cy="32" r="4" />
      <circle cx={join ? 2 : 118} cy="110" r="4" />
      <circle cx={join ? 2 : 118} cy="188" r="4" />
    </svg>
  );
}

function StartRail({ nodes, flow = "join" }) {
  const cards = (
    <div className="poly-rail__cards">
      {nodes.map((node) => (
        <div className={`poly-node poly-node--${node.tone}`} key={node.title}>
          <span><RailIcon name={node.icon} /></span>
          <div>
            <strong>{node.title}</strong>
            <small>{node.meta}</small>
          </div>
          <em>{node.tag}</em>
        </div>
      ))}
    </div>
  );
  if (flow === "split") {
    return (
      <div className="poly-rail is-split">
        <div className="poly-rail__spine" />
        <RailFork flow="split" />
        {cards}
      </div>
    );
  }
  if (flow === "through") {
    return (
      <div className="poly-rail is-through">
        <div className="poly-rail__spine" />
        <RailFork flow="split" />
        {cards}
        <RailFork flow="join" />
        <div className="poly-rail__spine" />
      </div>
    );
  }
  return (
    <div className="poly-rail is-join">
      {cards}
      <RailFork flow="join" />
      <div className="poly-rail__spine" />
    </div>
  );
}

function usePolyScroll(count, mode = "slide") {
  const rootRef = useRef(null);
  const viewRef = useRef(null);
  const stripRef = useRef(null);
  const indexRef = useRef(0);
  const goRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);
  const last = Math.max(1, count - 1);

  useEffect(() => {
    const root = rootRef.current;
    const track = root?.querySelector("[data-track]");
    const wide = window.matchMedia("(min-width: 981px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let snapTimer = 0;
    let scrollRaf = 0;
    let smooth = 0;

    const frameWidth = () => viewRef.current?.offsetWidth || 1;
    const show = (i) => {
      const next = Math.min(last, Math.max(0, i));
      if (next === indexRef.current) return;
      indexRef.current = next;
      setIndex(next);
    };
    const place = (p) => {
      const node = stripRef.current;
      if (!node) return;
      if (mode === "fade" || mode === "snap") {
        const active = Math.round(p * last);
        if (mode === "fade") {
          if (node.dataset.fade === String(active)) return;
          node.dataset.fade = String(active);
          Array.from(node.children).forEach((frame, i) => {
            const on = i === active;
            frame.style.opacity = on ? "1" : "0";
            frame.style.zIndex = on ? "1" : "0";
            frame.classList.toggle("is-on", on);
          });
          return;
        }
        if (node.dataset.snap === String(active)) return;
        const first = node.dataset.snap == null;
        node.dataset.snap = String(active);
        if (first) node.style.transition = "none";
        node.style.transform = `translate3d(${-active * (frameWidth() + 28)}px,0,0)`;
        if (first) requestAnimationFrame(() => { node.style.transition = ""; });
        return;
      }
      node.style.transform = `translate3d(${-p * frameWidth() * last}px,0,0)`;
    };

    const rest = () => {
      setLive(false);
      if (track) track.style.height = "";
      place(indexRef.current / last);
      goRef.current = (i) => {
        show(i);
        place(Math.min(last, Math.max(0, i)) / last);
      };
    };

    if (!wide.matches || reduce.matches || !track) {
      rest();
      const onChange = () => {
        if (wide.matches && !reduce.matches) window.location.reload();
      };
      wide.addEventListener("change", onChange);
      return () => wide.removeEventListener("change", onChange);
    }

    setLive(true);
    track.style.height = `calc(90svh * ${count})`;
    const pinTop = 72;
    const span = () => Math.max(1, track.offsetHeight - (window.innerHeight - pinTop));
    const progress = () => {
      const top = track.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, (pinTop - top) / span()));
    };
    const ease = (t) => 1 - (1 - t) ** 3;
    const animateTo = (p) => {
      const from = window.scrollY;
      const toY = window.scrollY + track.getBoundingClientRect().top - pinTop + span() * p;
      const start = performance.now();
      cancelAnimationFrame(scrollRaf);
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 420);
        window.scrollTo(0, from + (toY - from) * ease(t));
        if (t < 1) scrollRaf = requestAnimationFrame(tick);
      };
      scrollRaf = requestAnimationFrame(tick);
    };
    goRef.current = (i) => animateTo(Math.min(last, Math.max(0, i)) / last);

    const snap = () => {
      const p = progress();
      if (p <= 0 || p >= 1) return;
      const raw = p * last;
      const nearest = Math.round(raw);
      if (Math.abs(raw - nearest) < 0.02) return;
      animateTo(nearest / last);
    };
    const onScroll = () => {
      window.clearTimeout(snapTimer);
      snapTimer = window.setTimeout(snap, 320);
    };
    const loop = () => {
      const target = progress();
      smooth += (target - smooth) * 0.22;
      if (Math.abs(target - smooth) < 0.0008) smooth = target;
      place(smooth);
      show(Math.round(smooth * last));
      raf = requestAnimationFrame(loop);
    };
    smooth = progress();
    raf = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      window.clearTimeout(snapTimer);
      window.removeEventListener("scroll", onScroll);
      track.style.height = "";
      if (stripRef.current) {
        stripRef.current.style.transform = "";
        Array.from(stripRef.current.children).forEach((frame) => {
          frame.style.opacity = "";
          frame.style.zIndex = "";
        });
      }
    };
  }, [count, last, mode]);

  return {
    rootRef,
    viewRef,
    stripRef,
    index,
    indexRef,
    live,
    last,
    jump: (i) => goRef.current?.(i),
  };
}

function marketQuote(key, name) {
  if (key === "currencies") return { figure: "0.0", unit: "pips", label: name };
  if (key === "metals" && name.startsWith("XAU")) return { figure: "5¢", unit: "gold", label: name };
  if (key === "metals" && name.startsWith("XAG")) return { figure: name, unit: "silver", label: "Spot" };
  if (key === "energy") return { figure: name, unit: "spot", label: "Energy" };
  if (key === "indices") return { figure: name, unit: "index", label: "Index" };
  return { figure: name, unit: "future", label: "Futures" };
}

function QuoteMark() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
      <path d="M2.5 11.5 6.2 7.2 8.6 9.1 13.5 3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.6 3.8h3.9V7.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const MARKET_LINES = {
  currencies: "Major, minor and exotic pairs, with raw spreads and fast execution.",
  metals: "Gold, silver, platinum and palladium. Gold spreads from 5 cents on Raw Spread.",
  energy: "Brent, WTI and natural gas, on the same account as the other markets.",
  indices: "US, UK, Europe and Japan indices, including Dow Jones, NASDAQ and FTSE 100.",
  futures: "Metals, currencies, indices and energies, traded as futures from one account.",
};

function PolygonMarkets() {
  const { to } = useOption();
  const scroll = usePolyScroll(MARKET_KEYS.length, "fade");
  const total = String(MARKET_KEYS.length).padStart(2, "0");

  return (
    <section className={`poly-scroll poly-markets ${scroll.live ? "is-live" : ""}`} ref={scroll.rootRef}>
      <div className="poly-scroll__track" data-track>
        <div className="poly-scroll__pin">
          <div className="poly-start__head" data-poly>
            <h2>Five markets on one account.</h2>
            <p>Currencies, metals, energy, indices and futures. Trade one, or use them together.</p>
          </div>
          <div className="poly-scroll__stage">
            <div className="poly-scroll__copies">
              <div className="poly-scroll__copy-stack">
                {MARKET_KEYS.map((key, i) => {
                  const market = MARKETS[key];
                  return (
                    <div className={`poly-scroll__copy ${i === scroll.index ? "is-on" : ""}`} key={key}>
                      <p className="poly-count">{String(i + 1).padStart(2, "0")} / {total}</p>
                      <h3>{market.name}</h3>
                      <p>{MARKET_LINES[key]}</p>
                      <Link className="poly-start__cta" to={to(`/markets/${key}`)}>View market <span aria-hidden="true">→</span></Link>
                    </div>
                  );
                })}
              </div>
              <div className="poly-start__nav">
                <button type="button" onClick={() => scroll.jump(scroll.indexRef.current - 1)} disabled={scroll.index === 0}>‹ Prev</button>
                <button type="button" onClick={() => scroll.jump(scroll.indexRef.current + 1)} disabled={scroll.index === scroll.last}>Next ›</button>
              </div>
              <div className="poly-start__ticks" role="tablist" aria-label="Markets">
                {MARKET_KEYS.map((key, i) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={i === scroll.index}
                    aria-label={MARKETS[key].name}
                    className={i === scroll.index ? "is-on" : ""}
                    onClick={() => scroll.jump(i)}
                  />
                ))}
              </div>
            </div>
            <div className="poly-scroll__view" ref={scroll.viewRef}>
              <div className="poly-scroll__strip" ref={scroll.stripRef}>
                {MARKET_KEYS.map((key) => {
                  const market = MARKETS[key];
                  return (
                    <div className="poly-scroll__frame" key={key}>
                      <aside className="poly-market">
                        <ul>
                          {market.instruments.slice(0, 4).map((name) => {
                            const quote = marketQuote(key, name);
                            const priced = key === "currencies" || (key === "metals" && name.startsWith("XAU"));
                            return (
                              <li className="poly-quote" key={name}>
                                <span className="poly-quote__icon"><QuoteMark /></span>
                                <p>
                                  <strong>{priced ? <span>from </span> : null}{quote.figure}</strong>
                                  <em>{quote.unit}</em>
                                </p>
                                <small>{quote.label}</small>
                              </li>
                            );
                          })}
                        </ul>
                        <dl>
                          {market.stats.map(([label, value]) => (
                            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                          ))}
                        </dl>
                      </aside>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PolygonStart() {
  const { to } = useOption();
  const scroll = usePolyScroll(STEPS.length);
  const steps = STEPS.length;

  return (
    <section className={`poly-scroll ${scroll.live ? "is-live" : ""}`} ref={scroll.rootRef}>
      <div className="poly-scroll__track" data-track>
        <div className="poly-scroll__pin">
          <div className="poly-start__head" data-poly>
            <h2>Get started in four steps.</h2>
            <p>Register with the partner, complete KYC, fund the account, then start trading.</p>
          </div>
          <div className="poly-scroll__stage">
            <div className="poly-scroll__copies">
              <div className="poly-scroll__copy-stack">
                {STEPS.map((step, i) => {
                  const extra = START_FLOW[i];
                  return (
                    <div className={`poly-scroll__copy ${i === scroll.index ? "is-on" : ""}`} key={step.n}>
                      <p className="poly-count">{step.n} / {String(steps).padStart(2, "0")}</p>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                      {extra.external ? (
                        <a className="poly-start__cta" href={REGISTER_URL}>{extra.cta} <span aria-hidden="true">→</span></a>
                      ) : (
                        <Link className="poly-start__cta" to={to(extra.to)}>{extra.cta} <span aria-hidden="true">→</span></Link>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="poly-start__nav">
                <button type="button" onClick={() => scroll.jump(scroll.indexRef.current - 1)} disabled={scroll.index === 0}>‹ Prev</button>
                <button type="button" onClick={() => scroll.jump(scroll.indexRef.current + 1)} disabled={scroll.index === scroll.last}>Next ›</button>
              </div>
              <div className="poly-start__ticks" role="tablist" aria-label="Get started steps">
                {STEPS.map((item, i) => (
                  <button
                    key={item.n}
                    type="button"
                    role="tab"
                    aria-selected={i === scroll.index}
                    aria-label={item.title}
                    className={i === scroll.index ? "is-on" : ""}
                    onClick={() => scroll.jump(i)}
                  />
                ))}
              </div>
            </div>
            <div className="poly-scroll__view" ref={scroll.viewRef}>
              <div className="poly-scroll__strip" ref={scroll.stripRef}>
                {START_FLOW.map((flow) => (
                  <div className="poly-scroll__frame" key={flow.cta}>
                    <StartRail nodes={flow.nodes} flow={flow.flow} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_FIGURES = ["75+", "0.0", "<0.1s", "CMA", "MT4", "24/7"];

function WhyDots() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <circle
          key={i}
          cx={16 + (i % 4) * 18}
          cy={16 + Math.floor(i / 4) * 18}
          r={i % 5 === 0 ? 4 : 2.2}
          fill={i % 5 === 0 ? "#8b89ff" : "rgba(255,255,255,0.38)"}
        />
      ))}
    </svg>
  );
}

function WhySpread() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <path d="M14 28h60M14 60h60" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 44h44" fill="none" stroke="#8b89ff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="22" cy="44" r="4" fill="#8b89ff" />
      <circle cx="66" cy="44" r="4" fill="#fff" />
    </svg>
  );
}

function WhySpeed() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <path d="M18 58c8-22 44-22 52 0" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
      <path d="M24 58c6-16 34-16 40 0" fill="none" stroke="#8b89ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 54 58 36" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="44" cy="54" r="4" fill="#8b89ff" />
    </svg>
  );
}

function WhySeal() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <path d="M44 14 68 24v20c0 16-10 26-24 32-14-6-24-16-24-32V24z" fill="none" stroke="#8b89ff" strokeWidth="2.4" />
      <path d="M34 44l6 6 14-16" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhyWindows() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <rect x="16" y="22" width="40" height="30" rx="6" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
      <rect x="32" y="36" width="40" height="30" rx="6" fill="#12121a" stroke="#8b89ff" strokeWidth="2.4" />
      <path d="M40 48h24M40 56h16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function WhyClock() {
  return (
    <svg viewBox="0 0 88 88" aria-hidden="true">
      <circle cx="44" cy="44" r="24" fill="none" stroke="#8b89ff" strokeWidth="2.4" />
      <path d="M44 28v16l12 8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="44" r="3" fill="#8b89ff" />
    </svg>
  );
}

const WHY_MARKS = [WhyDots, WhySpread, WhySpeed, WhySeal, WhyWindows, WhyClock];

function PolygonWhy() {
  const { to } = useOption();
  const slides = WHY.map((item, i) => ({ ...item, figure: WHY_FIGURES[i], Mark: WHY_MARKS[i] }));
  const pairs = [];
  for (let i = 0; i < slides.length; i += 2) pairs.push(slides.slice(i, i + 2));
  const scroll = usePolyScroll(pairs.length, "snap");

  return (
    <section className={`poly-scroll poly-why ${scroll.live ? "is-live" : ""}`} ref={scroll.rootRef}>
      <div className="poly-scroll__track" data-track>
        <div className="poly-scroll__pin">
          <div className="poly-why-stage">
            <div className="poly-why__copy" data-poly>
              <h2>Why FOGM.</h2>
              <p>Clients come through FOGM for the introduction. Pricing, execution and the platforms sit with the regulated partner.</p>
            </div>
            <div className="poly-why-row">
              <div className="poly-scroll__view" ref={scroll.viewRef}>
                <div className="poly-scroll__strip" ref={scroll.stripRef}>
                  {pairs.map((pair) => (
                    <div className="poly-scroll__frame" key={pair[0].title}>
                      <div className="poly-why-pair">
                        {pair.map((item) => (
                          <article className="poly-why-card" key={item.title}>
                            <span className="poly-why-art">
                              <item.Mark />
                              <b>{item.figure}</b>
                            </span>
                            <div>
                              <h3>{item.title}</h3>
                              <p>{item.text}</p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="poly-start__ticks" role="tablist" aria-label="Why FOGM">
              {pairs.map((pair, i) => (
                <button
                  key={pair[0].title}
                  type="button"
                  role="tab"
                  aria-selected={i === scroll.index}
                  aria-label={pair.map((item) => item.title).join(", ")}
                  className={i === scroll.index ? "is-on" : ""}
                  onClick={() => scroll.jump(i)}
                />
              ))}
            </div>
            <Link className="poly-pill" to={to("/company/why-fastone")}>Why FOGM <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const POLY_WHO = [
  ["Active traders", "Raw pricing, MT4 and MT5, and leverage up to 1:500 on the Standard account."],
  ["Gold and index traders", "Gold spreads from 5 cents on Raw Spread, plus US, UK, Europe and Japan indices."],
  ["Introducing partners", "Introduce clients under the CMA Category 5 framework, with reporting and partner support."],
];

export function PolygonHome() {
  const { to } = useOption();
  const pageRef = useRef(null);
  const standard = ACCOUNTS[0];
  const raw = ACCOUNTS[1];
  const zero = ACCOUNTS[2];

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll("[data-poly]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.22, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  return (
    <div className="poly-page" ref={pageRef}>
      <section className="poly-hero">
        <div className="poly-hero__copy">
          <h1>
            Trade global markets
            <span>from one account.</span>
          </h1>
          <p>
            FOGM introduces you to regulated execution partners under a CMA Category 5 licence.
            Raw spreads from 0.0. Execution under 0.1 seconds. MT4 and MT5.
          </p>
          <a className="poly-btn" href={REGISTER_URL}>Get started</a>
        </div>
        <div className="poly-stats">
          {PROOF.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="poly-rails">
        <article data-poly="1">
          <h3>Raw pricing</h3>
          <p>Spreads from 0.0 pips on the Raw Spread account.</p>
          <strong>0.0</strong>
        </article>
        <article data-poly="2">
          <h3>Fast execution</h3>
          <p>Most orders fill in under a tenth of a second.</p>
          <strong>&lt;0.1s</strong>
        </article>
        <article data-poly="3">
          <h3>Partner funding</h3>
          <p>Deposits and withdrawals are held by the regulated broker.</p>
          <strong>Direct</strong>
        </article>
      </section>

      <PolygonWhy />

      <PolygonMarkets />

      <section className="poly-split">
        <div className="poly-split__copy" data-poly>
          <h2>Pick the pricing.</h2>
          <p>Three account types at the partner broker. The platforms stay the same. Spreads and commission change.</p>
        </div>
        <div className="poly-compare">
          <article className="is-on" data-poly="1">
            <p>Raw Spread</p>
            <p className="poly-compare__note">{raw.tagline}</p>
            <ul>
              <li>{raw.commission}</li>
              <li>{raw.deposit} {raw.depositLabel}</li>
              <li>{raw.leverage}</li>
              <li>Gold {raw.goldSpread.toLowerCase()}</li>
            </ul>
            <div className="poly-compare__stat">
              <h3>{raw.spread}</h3>
              <span>spreads from</span>
            </div>
          </article>
          <article data-poly="2">
            <p>Standard</p>
            <p className="poly-compare__note">Tight spreads, with no commission on top.</p>
            <ul>
              <li>{standard.commission}</li>
              <li>{standard.deposit} {standard.depositLabel}</li>
              <li>{standard.leverage}</li>
            </ul>
            <div className="poly-compare__stat">
              <h3>{standard.spread}</h3>
              <span>spreads from</span>
            </div>
          </article>
          <article data-poly="3">
            <p>Zero Spread</p>
            <p className="poly-compare__note">Zero spreads and zero commission.</p>
            <ul>
              <li>Commission {zero.commission}</li>
              <li>{zero.deposit} {zero.depositLabel}</li>
              <li>{zero.leverage}</li>
            </ul>
            <div className="poly-compare__stat">
              <h3>0.0</h3>
              <span>spreads</span>
            </div>
          </article>
        </div>
        <Link className="poly-pill" to={to("/trading/accounts")}>View accounts <span aria-hidden="true">→</span></Link>
      </section>

      <PolygonStart />

      <section className="poly-who">
        <h2 data-poly>Who it is for</h2>
        <p data-poly>One introduction, used three ways.</p>
        <ol>
          {POLY_WHO.map(([title, text], i) => (
            <li key={title} data-poly={i + 1}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default function OptionHome() {
  const { option } = useOption();
  if (option === "phantom") return <PhantomHome />;
  if (option === "polygon") return <PolygonHome />;
  if (option === "paxos") return <PaxosHome />;
  if (option === "classic") return <ClassicHome />;
  return <PublicHome />;
}
