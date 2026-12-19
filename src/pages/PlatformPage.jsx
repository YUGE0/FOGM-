import { useParams, Navigate, Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { PLATFORMS, LOGIN_URL } from "../data/site";

const STATS = {
  "metatrader-4": [
    ["9", "Timeframes"],
    ["30", "Built-in indicators"],
    ["23", "Analytical objects"],
    ["6", "Pending order types"],
  ],
  "metatrader-5": [
    ["21", "Timeframes"],
    ["38", "Built-in indicators"],
    ["44", "Analytical objects"],
    ["200+", "Instruments"],
  ],
};

export default function PlatformPage() {
  const { platform } = useParams();
  const data = PLATFORMS[platform];

  if (!data) return <Navigate to="/" replace />;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Platforms" }, { name: data.name }]}
        title={`${data.name} (${data.short})`}
        description={data.intro}
      >
        <a href={data.downloadUrl} className="btn btn--primary" target="_blank" rel="noopener noreferrer">
          Get {data.short}
        </a>
        <Link to="/trading/accounts" className="btn btn--ghost">
          Compare accounts
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">At a glance</div>
            <h2>Why traders choose {data.short}.</h2>
            <p>Flexible trading systems, algorithmic trading and mobile apps for traders of every level.</p>
          </div>
          <div className="stats">
            {(STATS[platform] || []).map(([value, label]) => (
              <div className="stat" key={label}>
                <h3>{value}</h3>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="feature-grid">
            {data.features.map((f) => (
              <div className="feature-card" key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Markets</div>
            <h2>What you can trade on {data.short}.</h2>
            <p>
              CFDs on more than 200 instruments: currency pairs, metals, cryptocurrencies, stocks, indices and energies.
            </p>
          </div>
          <div className="feature-grid">
            {data.markets.map((m) => (
              <div className="feature-card" key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Get started with ${data.name}`}
        text="Download the platform, or log in to start trading."
        buttonText={`Get ${data.short}`}
        buttonHref={data.downloadUrl}
        secondaryText="Log in"
        secondaryHref={LOGIN_URL}
      />
    </>
  );
}
