import { Link } from "react-router-dom";
import { ACCOUNTS, MARKETS, PLATFORMS, REGISTER_URL } from "../data/site";
import { PARTNERS, REGULATION, STEPS, TRUST, WHY } from "./content";
import { useOption } from "./useOption";

const MARKET_KEYS = ["currencies", "metals", "energy", "indices", "futures"];

function Silk({ id }) {
  return (
    <svg className="px-silk" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-base`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f4f3ff" />
          <stop offset="42%" stopColor="#b9b5ff" />
          <stop offset="100%" stopColor="#3a37d6" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <rect width="1200" height="800" fill={`url(#${id}-base)`} />
      <g className="px-silk__flow" filter={`url(#${id}-blur)`}>
        <path fill="#ffffff" opacity="0.72" d="M-160,500 C140,320 260,660 540,490 C840,300 980,680 1380,440 L1380,900 L-160,900 Z" />
        <path fill="#2a27b8" opacity="0.55" d="M-120,720 C200,500 440,820 740,620 C1040,400 1120,740 1360,560 L1360,960 L-120,960 Z" />
        <path fill="#514dff" opacity="0.5" d="M160,540 C400,360 560,680 840,500 C1080,340 1160,600 1360,450 L1360,760 L120,760 Z" />
      </g>
      <g className="px-silk__flow px-silk__flow--late" filter={`url(#${id}-blur)`}>
        <path fill="#7a76f2" opacity="0.9" d="M-180,300 C100,100 280,440 600,230 C940,10 1060,380 1400,170 L1400,-100 L-180,-100 Z" />
        <path fill="#f8f7ff" opacity="0.82" d="M-80,230 C180,40 380,300 700,140 C1000,-20 1100,270 1380,100 L1380,-80 L-80,-80 Z" />
      </g>
    </svg>
  );
}

function Stage({ id, children }) {
  return (
    <div className="px-stage">
      <Silk id={id} />
      <div className="px-glass">{children}</div>
    </div>
  );
}

function depositLine(account) {
  const prefix = account.depositLabel === "maximum deposit" ? "Up to" : "From";
  return `${prefix} ${account.deposit}`;
}

export function PaxosHome() {
  const { to } = useOption();
  const bands = [
    {
      name: "Markets",
      text: "Currencies, metals, energy, indices and futures, opened with a regulated execution partner.",
      href: "/markets/currencies",
      cta: "Explore markets",
    },
    {
      name: "Accounts",
      text: "Standard, Raw Spread and Zero Spread are offered by the regulated execution brokers.",
      href: "/trading/accounts",
      cta: "Compare accounts",
    },
    {
      name: "Platforms",
      text: "Industry-standard terminals, plus Expert Advisors and custom indicators.",
      href: "/platforms/metatrader-5",
      cta: "View platforms",
    },
  ];

  return (
    <>
      <section className="px-hero">
        <Silk id="hero" />
        <div className="px-hero__copy">
          <h1>Five markets.<br />One introduction.</h1>
          <p>FOGM introduces you to regulated execution partners. CMA Category 5. MT4 and MT5, from one account.</p>
          <a className="px-btn" href={REGISTER_URL}>Get started</a>
        </div>
        <div className="px-logos">
          {MARKET_KEYS.map((key) => <span key={key}>{MARKETS[key].name}</span>)}
        </div>
        <button
          type="button"
          className="px-down"
          aria-label="Next section"
          onClick={() => document.getElementById("px-next")?.scrollIntoView()}
        />
      </section>

      <section className="px-block" id="px-next">
        <div className="ro-wrap">
          <h2>A clear role, and a direct path onto the platform.</h2>
          <p className="px-lede">FOGM promotes and introduces. It does not hold client money or execute the trade.</p>
          <div className="px-cards">
            {TRUST.slice(0, 3).map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-block px-block--tight">
        <div className="ro-wrap">
          <h2>One introduction, not a stack of accounts.</h2>
          <div className="px-acc">
            {bands.map((band, index) => (
                <div key={band.name} className="is-open">
                  <div className="px-row">
                    <span>{index + 1}</span>
                    <strong>{band.name}</strong>
                    <i aria-hidden="true" />
                  </div>
                  <div className="px-panel">
                      <div className="px-panel__num" aria-hidden="true">{index + 1}</div>
                      <h3>{band.name}</h3>
                      <div className="px-panel__copy">
                        <p>{band.text}</p>
                        <Link className="px-more" to={to(band.href)}>{band.cta}</Link>
                      </div>
                      {index === 0 && (
                        <Stage id="markets">
                          <p className="px-glass__kicker">Five markets</p>
                          <ul>
                            {MARKET_KEYS.map((key) => (
                              <li key={key}>
                                <span>{MARKETS[key].name}</span>
                                <em>{MARKETS[key].stats[1][1]}</em>
                              </li>
                            ))}
                          </ul>
                        </Stage>
                      )}
                      {index === 1 && (
                        <Stage id="accounts">
                          <p className="px-glass__kicker">Accounts</p>
                          <ul className="px-glass__accounts">
                            {ACCOUNTS.map((account) => (
                              <li key={account.id} className={account.id === "zero" ? "is-lead" : undefined}>
                                <span>{account.name}</span>
                                <em>{depositLine(account)}</em>
                                <small>
                                  Spreads {account.spread.replace(/^From /, "from ")}
                                  {account.id !== "zero" ? ` · Gold ${account.goldSpread.replace(/^From /, "from ")}` : " · Commission 0"}
                                </small>
                              </li>
                            ))}
                          </ul>
                        </Stage>
                      )}
                      {index === 2 && (
                        <Stage id="platforms">
                          <p className="px-glass__kicker">One account</p>
                          <div className="px-glass__platforms">
                            {Object.entries(PLATFORMS).map(([key, platform]) => (
                              <Link key={key} to={to(`/platforms/${key}`)}>{platform.short}</Link>
                            ))}
                          </div>
                          <p>Expert Advisors and custom indicators.</p>
                        </Stage>
                      )}
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-block">
        <div className="ro-wrap">
          <h2>Why clients come through FOGM.</h2>
          <p className="px-lede">The same introduction, with the conditions the partner actually offers.</p>
          <div className="px-cols">
            {WHY.map((item, index) => (
              <article key={item.title}>
                <span>{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-band">
        <div className="ro-wrap">
          <h2>Licensed, and clear about the role.</h2>
          <p className="px-lede">FOGM is licensed to introduce. The account sits with the partner.</p>
          <div className="px-cols px-cols--reg">
            {REGULATION.map((item, index) => (
              <article key={item.title}>
                <b>{["CMA", "Scope", "Funds"][index]}</b>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-block">
        <div className="ro-wrap">
          <h2>Four steps with the partner.</h2>
          <div className="px-cols px-cols--4">
            {STEPS.map((step, index) => (
              <article key={step.n}>
                <span>{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="px-cols px-cols--partner">
            {PARTNERS.how.map((item) => (
              <article key={item.title}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <Link className="px-more" to={to("/partners")}>Partner programme</Link>
        </div>
      </section>

      <section className="px-close">
        <div className="px-close__panel">
          <Silk id="close" />
          <div className="px-close__card">
            <span>Get started</span>
            <h2>Open an account.</h2>
            <a className="px-btn" href={REGISTER_URL}>Get started</a>
          </div>
        </div>
      </section>
    </>
  );
}
