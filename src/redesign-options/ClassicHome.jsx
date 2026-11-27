import { useState } from "react";
import { Link } from "react-router-dom";
import { ACCOUNTS, MARKETS, PLATFORMS, REGISTER_URL } from "../data/site";
import { PARTNERS, PROOF, REGULATION, STEPS, TRUST, WHY } from "./content";
import { useOption } from "./useOption";

const MARKET_ORDER = ["currencies", "metals", "energy", "indices", "futures"];

const TERM = {
  standard: "Spreads from 1.2",
  "raw-spread": "Gold from 5 cents",
  zero: "Spreads 0 · commission 0",
};

const TRUST_LINKS = [
  { item: TRUST[0], to: "/company/regulation" },
  { item: TRUST[1], to: "/trading/pricing" },
  { item: TRUST[2], to: "/trading/deposits-withdrawals" },
  { item: TRUST[3], to: "/contact" },
];

const WHO = [
  ["Active traders", "Raw pricing, MT4 and MT5, and leverage up to 1:500 on the Standard account.", "/trading/accounts"],
  ["Gold and index traders", "Gold spreads from 5 cents on Raw Spread, plus US, UK, Europe and Japan indices.", "/markets/metals"],
  ["Introducing partners", "Introduce clients under the CMA Category 5 framework, with reporting and partner support.", "/partners"],
];

function depositLine(account) {
  return account.depositLabel === "maximum deposit" ? `Up to ${account.deposit}` : `From ${account.deposit}`;
}

const BARS = [
  [18, 86, 40, true],
  [50, 58, 56, false],
  [82, 72, 34, true],
  [114, 42, 50, true],
  [146, 64, 52, false],
  [178, 36, 38, true],
  [210, 50, 60, false],
  [242, 28, 34, true],
  [274, 22, 28, true],
];

const PAIRS = [
  ["EUR", "USD", "M2 18 C16 8 28 6 42 14 S70 22 86 8"],
  ["GBP", "USD", "M2 12 C18 20 30 4 46 12 S68 6 86 16"],
  ["USD", "JPY", "M2 16 C20 6 34 22 50 10 S72 4 86 12"],
];

function ChartScene() {
  return (
    <div className="cb-scene cb-scene--graph" data-scene="graph">
      <p>Markets</p>
      <strong>Charts</strong>
      <svg viewBox="0 0 310 168" aria-hidden="true">
        {[40, 80, 120].map((y) => <line key={y} x1="8" x2="302" y1={y} y2={y} stroke="#eef0f3" />)}
        {BARS.map(([x, y, h, up]) => (
          <g key={x} className="cb-bar">
            <line x1={x + 8} x2={x + 8} y1={y - 14} y2={y + h + 12} stroke={up ? "#3533cd" : "#b7b5ee"} />
            <rect x={x} y={y} width="16" height={h} rx="3" fill={up ? "#3533cd" : "#d9d7ff"} />
          </g>
        ))}
        <path className="cb-trace" d="M26 92 C58 48 78 104 122 46 S176 30 214 58 S262 24 296 20" />
      </svg>
      <div className="cb-chips"><span>XAUUSD</span><span>US30</span><span>UKOIL</span></div>
    </div>
  );
}

function CryptoScene() {
  return (
    <div className="cb-scene cb-scene--crypto" data-scene="crypto">
      <p>Markets</p>
      <strong>Crypto</strong>
      <div className="cb-coins">
        <div className="cb-coin"><b>BTC</b></div>
        <div className="cb-coin is-mid"><b>ETH</b></div>
        <div className="cb-coin"><b>SOL</b></div>
      </div>
      <svg className="cb-spark" viewBox="0 0 280 56" aria-hidden="true">
        <path d="M4 40 C28 40 36 18 62 22 S100 46 128 28 S170 8 198 18 S240 40 276 14" />
      </svg>
      <div className="cb-chips"><span>BTC</span><span>ETH</span><span>SOL</span></div>
    </div>
  );
}

function ForexScene() {
  return (
    <div className="cb-scene cb-scene--forex" data-scene="forex">
      <p>Markets</p>
      <strong>Forex</strong>
      <div className="cb-pairs">
        {PAIRS.map(([base, quote, d]) => (
          <div key={base + quote}>
            <strong>{base}<i>/</i>{quote}</strong>
            <svg viewBox="0 0 88 28" aria-hidden="true"><path d={d} /></svg>
          </div>
        ))}
      </div>
      <div className="cb-chips"><span>EURUSD</span><span>GBPUSD</span><span>USDJPY</span></div>
    </div>
  );
}

function MarketLoop() {
  return (
    <div className="cb-stage">
      <div className="cb-loop">
        <ChartScene />
        <CryptoScene />
        <ForexScene />
      </div>
      <div className="cb-pips" aria-hidden="true"><span /><span /><span /></div>
    </div>
  );
}

export function ClassicHome() {
  const { to } = useOption();
  const [market, setMarket] = useState("currencies");
  const active = MARKETS[market];

  return (
    <>
      <section className="cb-hero">
        <div className="cb-hero__copy">
          <h1>Global markets. A regulated introduction.</h1>
          <p>FOGM introduces you to regulated partners for currencies, metals, energy, indices and futures. We do not hold client funds or execute the trade.</p>
          <a className="cb-btn" href={REGISTER_URL}>Get started</a>
        </div>
        <MarketLoop />
      </section>

      <section className="cb-proof" aria-label="Published terms">
        {PROOF.map((item) => (
          <div key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="cb-dark">
        <div className="cb-dark__grid">
          <div className="cb-desk" aria-hidden="true">
            <p>Your options</p>
            {ACCOUNTS.map((account) => (
              <div key={account.id} className={account.id === "zero" ? "is-lead" : undefined}>
                <strong>{account.name}</strong>
                <span>{depositLine(account)}</span>
                <b>{TERM[account.id]}</b>
              </div>
            ))}
          </div>
          <div>
            <h2>Three accounts. One introduction.</h2>
            <p>Standard, Raw Spread and Zero Spread sit on the partner platform. You choose the terms. The partner opens the account, holds the money and executes the trade.</p>
            <Link className="cb-btn cb-btn--light" to={to("/trading/accounts")}>Compare accounts</Link>
          </div>
        </div>
      </section>

      <section className="cb-explore">
        <div className="cb-explore__grid">
          <div>
            <h2>Explore currencies, metals, energy and indices.</h2>
            <p>These are the markets we introduce. The figure on each list is a published account term, not a live quote.</p>
            <Link className="cb-btn cb-btn--ink" to={to(`/markets/${market}`)}>See this market</Link>
          </div>
          <div className="cb-book">
            <div className="cb-tabs" role="tablist">
              {MARKET_ORDER.map((key) => (
                <button key={key} type="button" role="tab" aria-selected={key === market} className={key === market ? "is-on" : undefined} onClick={() => setMarket(key)}>
                  {MARKETS[key].name}
                </button>
              ))}
            </div>
            <p className="cb-book__term">{active.stats[1][0]} <strong>{active.stats[1][1]}</strong></p>
            <ul>
              {active.instruments.slice(0, 6).map((name) => (
                <li key={name}>
                  <span className={`cb-mark cb-mark--${market}`} />
                  <strong>{name}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cb-trust">
        <h2>A clear role, and a direct path onto the platform.</h2>
        <p>FOGM promotes and introduces. It does not hold client money or execute the trade.</p>
        <div className="cb-trust__grid">
          {TRUST_LINKS.map(({ item, to: href }) => (
            <article key={item.title}>
              <span className="cb-icon" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <Link to={to(href)}>Read more</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="cb-why" id="why-fogm">
        <p className="cb-kicker">Why FOGM</p>
        <h2>Three decades strong.</h2>
        <p>Where experience meets modern trading.</p>
        <div className="cb-why__grid">
          {[
            ["CMA", WHY[3]],
            ["75+", WHY[0]],
            ["0.0", WHY[1]],
            ["<0.1s", WHY[2]],
            ["MT5", WHY[4]],
            ["24/7", WHY[5]],
          ].map(([figure, item], index) => (
            <article key={item.title} className={index === 0 ? "is-lead" : undefined}>
              <strong>{figure}</strong>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <Link className="cb-text" to={to("/company/why-fastone")}>Why FOGM</Link>
      </section>

      <section className="cb-platforms">
        <div className="cb-platforms__grid">
          <div>
            <h2>MT4 and MT5.</h2>
            <p>Industry-standard terminals, plus Expert Advisors and custom indicators.</p>
          </div>
          <div className="cb-plat">
            {Object.entries(PLATFORMS).map(([key, platform]) => (
              <Link key={key} to={to(`/platforms/${key}`)}>
                <strong>{platform.short}</strong>
                <span>{platform.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cb-steps">
        <h2>Four steps with the partner.</h2>
        <ol>
          {STEPS.map((step) => (
            <li key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cb-partner">
        <div>
          <h2>Partner programme.</h2>
          <p>Introduce traders. Earnings follow once they open an account and trade.</p>
          <Link className="cb-btn cb-btn--light" to={to("/partners")}>Partner programme</Link>
        </div>
        <ul>
          {PARTNERS.how.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cb-who">
        <h2>Who it is for</h2>
        <p>One introduction, used three ways.</p>
        <ol>
          {WHO.map(([title, text, href], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link to={to(href)}>View</Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="cb-reg">
        <div className="cb-reg__head">
          <h2>Licensed, and clear about the role.</h2>
          <p>FOGM is licensed to introduce. The account sits with the partner.</p>
        </div>
        <div className="cb-reg__grid">
          {REGULATION.map((item, index) => (
            <article key={item.title}>
              <b>{["CMA", "Scope", "Funds"][index]}</b>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cb-close">
        <h2>Open an account.</h2>
        <p>FOGM introduces you to the regulated partner. They hold the account, the funds and the execution.</p>
        <a className="cb-btn" href={REGISTER_URL}>Get started</a>
      </section>
    </>
  );
}
