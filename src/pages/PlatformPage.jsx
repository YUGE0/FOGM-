import { useParams, Navigate, Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { PLATFORMS, LOGIN_URL, REGISTER_URL } from "../data/site";

export default function PlatformPage() {
  const { platform } = useParams();
  const data = PLATFORMS[platform];

  if (!data) return <Navigate to="/" replace />;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Platforms", href: "/platforms/metatrader-4" }, { name: data.name }]}
        title={`${data.name} (${data.short})`}
        description={data.intro}
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Get {data.short}
        </a>
        <Link to="/trading/accounts" className="btn btn--ghost btn-lg" data-fx>
          Compare accounts
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">At a glance</div>
          <h2 className="h2">Why traders choose {data.short}.</h2>
          <p className="lead">Flexible trading systems, algorithmic trading and mobile apps for traders of every level.</p>
          <div className="grid g4 mt40">
            {data.stats.map(([value, label]) => (
              <div className="vcard stat" key={label}>
                <div className="v">{value}</div>
                <div className="k">{label}</div>
              </div>
            ))}
          </div>
          <div className="grid g2 mt40">
            {data.features.map((f) => (
              <div className="vcard" key={f.title}>
                <div className="h3">{f.title}</div>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Markets</div>
          <h2 className="h2">What you can trade on {data.short}.</h2>
          <p className="lead">CFDs on more than 200 instruments: currency pairs, metals, cryptocurrencies, stocks, indices and energies.</p>
          <div className="grid g3 mt40">
            {data.markets.map((m) => (
              <div className="vcard" key={m.name}>
                <div className="h3">{m.name}</div>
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
        buttonHref={REGISTER_URL}
        secondaryText="Log in"
        secondaryHref={LOGIN_URL}
      />
    </>
  );
}
