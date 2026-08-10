import { useParams, Navigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { PLATFORMS } from "../data/site";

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
          Download {data.name}
        </a>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="split__img">
            <img src="/images/metatrader-about.jpg" alt={`${data.name} platform`} />
          </div>
          <div>
            <h2>Why traders choose {data.short}</h2>
            <p>
              The many tools of the terminal — flexible trading systems, algorithmic trading and
              mobile trading — provide investment opportunities for traders of all skill levels,
              helping you determine entry and exit points and identify market trends.
            </p>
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
            <h2>What you can trade on {data.short}</h2>
            <p>
              Enjoy trading CFDs on more than 200 instruments — forex currency pairs, metals,
              cryptocurrencies, stocks, indices and energies.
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
        text="Better-than-market conditions, cutting-edge security and excellent customer service."
        buttonText={`Download ${data.short}`}
        buttonHref={data.downloadUrl}
      />
    </>
  );
}
