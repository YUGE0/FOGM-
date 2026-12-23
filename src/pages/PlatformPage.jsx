import { useParams, Navigate } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { PLATFORMS, LOGIN_URL, REGISTER_URL } from "../data/site";
import { card, cardA, cardP, cx, eyebrow, grid2, grid3, grid4, h2, h3, lead, wrap } from "../ui";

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
        <Btn href={REGISTER_URL} size="lg">Get {data.short}</Btn>
        <Btn to="/trading/accounts" variant="ghost" size="lg">Compare accounts</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>At a glance</div>
          <h2 className={h2} data-reveal>Why traders choose {data.short}.</h2>
          <p className={lead} data-reveal>Flexible trading systems, algorithmic trading and mobile apps for traders of every level.</p>
          <div className={cx(grid4, "mt-10")}>
            {data.stats.map(([value, label]) => (
              <div className={card} key={label} data-reveal>
                <div className="font-mono text-[clamp(32px,4vw,44px)] font-semibold tracking-[-0.04em] text-white">{value}</div>
                <div className="mt-1.5 text-[14px] leading-[1.45] text-[#a3b3d1]">{label}</div>
              </div>
            ))}
          </div>
          <div className={cx(grid2, "mt-10")}>
            {data.features.map((f) => (
              <div className={card} key={f.title} data-reveal>
                <div className={h3}>{f.title}</div>
                <p className={cardP}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Markets</div>
          <h2 className={h2} data-reveal>What you can trade on {data.short}.</h2>
          <p className={lead} data-reveal>CFDs on more than 200 instruments: currency pairs, metals, cryptocurrencies, stocks, indices and energies.</p>
          <div className={cx(grid3, "mt-10")}>
            {data.markets.map((m) => (
              <div className={cardA} key={m.name} data-reveal>
                <div className={h3}>{m.name}</div>
                <p className={cardP}>{m.text}</p>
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
