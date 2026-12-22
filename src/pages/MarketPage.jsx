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
      <PageHero
        crumbs={[{ name: "Markets", href: "/#markets" }, { name: data.name }]}
        title={data.title}
        description={data.intro}
        image={data.image}
        imageFilter={data.imageFilter}
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Start Trading {data.name}
        </a>
        <Link to="/trading/accounts" className="btn btn--ghost btn-lg" data-fx>
          Compare accounts
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap grid g2" style={{ alignItems: "start" }}>
          <div>
            <div className="eyebrow">Why Fastone</div>
            <h2 className="h2">{data.whyTitle}</h2>
            <div className="chips mt24">
              {data.instruments.map((inst) => (
                <span className="chip" key={inst}>{inst}</span>
              ))}
            </div>
          </div>
          <div className="vcard" style={{ padding: "12px 32px", borderRadius: 32 }}>
            {data.benefits.map((b) => (
              <div className="tick" key={b.strong}>
                <span className="ic">✓</span>
                <div>
                  <b>{b.strong}</b>
                  <span>{b.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Platforms</div>
          <h2 className="h2">Trade {data.name.toLowerCase()} on MT4 and MT5.</h2>
          <p className="lead">On desktop, web and mobile.</p>
          <div className="grid g2 mt40" style={{ gap: 16 }}>
            <Link to="/platforms/metatrader-4" className="vcard">
              <div>
                <div className="h3">MetaTrader 4</div>
                <p>The world's most popular trading platform.</p>
              </div>
              <span className="go">Explore MT4 →</span>
            </Link>
            <Link to="/platforms/metatrader-5" className="vcard">
              <div>
                <div className="h3">MetaTrader 5</div>
                <p>More timeframes and more order types.</p>
              </div>
              <span className="go">Explore MT5 →</span>
            </Link>
          </div>
          {data.noteHref && (
            <p style={{ marginTop: 24, color: "#A3B3D1" }}>
              New to crypto? Read the <Link to={data.noteHref}>cryptocurrency guide in Trading 101</Link>.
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
