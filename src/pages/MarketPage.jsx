import { useParams, Navigate, Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { MARKETS, REGISTER_URL } from "../data/site";
import { card, cardA, cardLink, cardP, chip, cx, eyebrow, go, grid2, h2, h3, lead, wrap } from "../ui";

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
        <Btn href={REGISTER_URL} size="lg">Start Trading {data.name}</Btn>
        <Btn to="/trading/accounts" variant="ghost" size="lg">Compare accounts</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={cx(wrap, grid2, "items-start")}>
          <div>
            <div className={eyebrow} data-reveal>Why Fastone</div>
            <h2 className={h2} data-reveal>{data.whyTitle}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {data.instruments.map((inst) => (
                <span className={chip} key={inst}>{inst}</span>
              ))}
            </div>
          </div>
          <div className={cx(card, "rounded-[32px] px-8 py-3")} data-reveal>
            {data.benefits.map((b) => (
              <div className="flex gap-4 border-b border-white/[0.07] py-[18px] last:border-b-0" key={b.strong}>
                <span className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-[10px] bg-[rgba(23,71,230,0.16)] text-[14px] font-bold text-[#7ea0ff]">✓</span>
                <div>
                  <b className="block text-[16px] text-white">{b.strong}</b>
                  <span className="mt-1 block text-[14px] leading-[1.55] text-[#a3b3d1]">{b.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Platforms</div>
          <h2 className={h2} data-reveal>Trade {data.name.toLowerCase()} on MT4 and MT5.</h2>
          <p className={lead} data-reveal>On desktop, web and mobile.</p>
          <div className={cx(grid2, "mt-10 gap-4")}>
            <Link to="/platforms/metatrader-4" className={cx(cardA, cardLink)} data-reveal>
              <div>
                <div className={h3}>MetaTrader 4</div>
                <p className={cardP}>The world's most popular trading platform.</p>
              </div>
              <span className={go}>Explore MT4 →</span>
            </Link>
            <Link to="/platforms/metatrader-5" className={cx(cardA, cardLink)} data-reveal>
              <div>
                <div className={h3}>MetaTrader 5</div>
                <p className={cardP}>More timeframes and more order types.</p>
              </div>
              <span className={go}>Explore MT5 →</span>
            </Link>
          </div>
          {data.noteHref && (
            <p className="mt-6 text-[#A3B3D1]">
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
