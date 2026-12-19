import { useParams, Navigate, Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { MARKETS, REGISTER_URL } from "../data/site";

export default function MarketPage() {
  const { market } = useParams();
  const data = MARKETS[market];

  if (!data) return <Navigate to="/" replace />;

  return (
    <>
      <PageHero crumbs={[{ name: "Markets" }, { name: data.name }]} title={data.title} description={data.intro}>
        <a href={REGISTER_URL} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Start Trading {data.name}
        </a>
        <Link to="/trading/accounts" className="btn btn--ghost">
          Compare accounts
        </Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <div className="eyebrow">Why Fastone</div>
            <h2>{data.whyTitle}</h2>
            <ul className="checklist">
              {data.benefits.map((b, i) => (
                <li key={i}>
                  <span>
                    <strong>{b.strong}</strong> {b.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="inst-grid">
              {data.instruments.map((inst) => (
                <div className="inst-chip" key={inst}>
                  {inst}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Platforms</div>
            <h2>Trade {data.name.toLowerCase()} on MT4 and MT5.</h2>
            <p>On desktop, web and mobile.</p>
          </div>
          <div className="platform-grid">
            <Link to="/platforms/metatrader-4" className="platform-card">
              <img src="/images/mt4.svg" alt="" />
              <h3>MetaTrader 4</h3>
              <p>The world's most popular trading platform.</p>
              <span className="link">Explore MT4 →</span>
            </Link>
            <Link to="/platforms/metatrader-5" className="platform-card">
              <img src="/images/mt5.svg" alt="" />
              <h3>MetaTrader 5</h3>
              <p>More timeframes and more order types.</p>
              <span className="link">Explore MT5 →</span>
            </Link>
          </div>
          {market === "crypto" && (
            <p className="section-footnote">
              New to crypto? Read the cryptocurrency guide in{" "}
              <Link to="/education/trading-101">Trading 101</Link>.
            </p>
          )}
        </div>
      </section>

      <CtaBand
        title={`Ready to trade ${data.name.toLowerCase()}?`}
        text="Open an account in minutes."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
