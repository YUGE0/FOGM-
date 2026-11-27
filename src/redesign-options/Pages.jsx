import { Link, Navigate, useParams } from "react-router-dom";
import Blocks from "../components/Blocks";
import { ACCOUNTS, FAQ_DISCLOSURES, FAQ_GROUPS, MARKETS, PLATFORMS, REGISTER_URL } from "../data/site";
import { EDUCATION_ARTICLES } from "../data/education";
import { LEGAL_DOCS, LEGAL_ENTITIES } from "../data/legal";
import {
  ABOUT, COMPLAINTS, CONTACT, DEPOSITS, EDUCATION_ORDER, JOURNEY, LEGAL_ORDER,
  LIQUIDITY, PARTNERS, PRICING, REGULATION, WHY,
} from "./content";
import { useOption } from "./useOption";

function Page({ eyebrow, title, lede, children }) {
  return (
    <article className="ro-page">
      <header className="ro-wrap ro-page__head">
        {eyebrow && <p className="ro-kicker">{eyebrow}</p>}
        <h1>{title}</h1>
        {lede && <p className="ro-lede">{lede}</p>}
      </header>
      <div className="ro-wrap ro-page__body">{children}</div>
    </article>
  );
}

function Cards({ items }) {
  return (
    <div className="ro-cards">
      {items.map((item) => (
        <article key={item.title} className="ro-card">
          {item.note && <p className="ro-kicker">{item.note}</p>}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function AccountsPage() {
  return (
    <Page eyebrow="Trading" title="Compare partner account types" lede="Standard, Raw Spread and Zero Spread are offered by our regulated execution brokers.">
      <div className="ro-cards ro-cards--3">
        {ACCOUNTS.map((account) => (
          <article key={account.id} className={`ro-card ${account.featured ? "is-featured" : ""}`}>
            <h3>{account.name}</h3>
            <p>{account.tagline}</p>
            <ul>{account.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}
      </div>
    </Page>
  );
}

export function PricingPage() {
  return (
    <Page eyebrow="Trading" title="NDD execution through our partners" lede="Deep liquidity and precise execution. No dealing desk. Orders go straight to the market.">
      <div className="ro-stats">
        {PRICING.stats.map((stat) => (
          <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>
        ))}
      </div>
      <Cards items={PRICING.advantages} />
    </Page>
  );
}

export function DepositsPage() {
  return (
    <Page eyebrow="Trading" title="Deposits and withdrawals" lede="Funding in USD, EUR, GBP and MUR goes to the regulated partner. FOGM does not hold client money.">
      <Cards items={DEPOSITS.methods} />
      <Cards items={DEPOSITS.points} />
    </Page>
  );
}

export function MarketPage() {
  const { market: key } = useParams();
  const { to } = useOption();
  const market = MARKETS[key];
  if (!market) return <Navigate to={to("/")} replace />;
  return (
    <Page eyebrow="Markets" title={market.title} lede={market.intro}>
      <div className="ro-stats">
        {market.stats.map(([label, value]) => (
          <div key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
      <ul className="ro-chips">{market.instruments.map((name) => <li key={name}>{name}</li>)}</ul>
      <h2>{market.whyTitle}</h2>
      <ul className="ro-list">
        {market.benefits.map((benefit) => (
          <li key={benefit.strong}><strong>{benefit.strong}</strong> {benefit.text}</li>
        ))}
      </ul>
    </Page>
  );
}

export function PlatformPage() {
  const { platform: key } = useParams();
  const { to } = useOption();
  const platform = PLATFORMS[key];
  if (!platform) return <Navigate to={to("/")} replace />;
  return (
    <Page eyebrow="Platforms" title={platform.name} lede={platform.intro}>
      <img className="ro-shot" src={platform.image} alt={platform.name} />
      <Cards items={platform.features} />
      <Cards items={platform.markets.map((item) => ({ title: item.name, text: item.text }))} />
      <a className="ro-btn ro-btn--solid" href={platform.downloadUrl}>Download {platform.short}</a>
    </Page>
  );
}

export function AboutPage() {
  return (
    <Page eyebrow="Company" title={ABOUT.title} lede={ABOUT.lede}>
      <img className="ro-shot" src="/images/regulations.jpg" alt="FOGM" />
      {ABOUT.heritage.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <Cards items={ABOUT.pillars} />
    </Page>
  );
}

export function WhyPage() {
  return (
    <Page eyebrow="Company" title="Why clients come through FOGM" lede="Once you trade through a regulated partner, the difference is in the pricing, the platforms and the support around them.">
      <Cards items={WHY} />
    </Page>
  );
}

export function RegulationPage() {
  return (
    <Page eyebrow="Company" title="Licensed, and clear about our role" lede="FastOne Global Markets LLC promotes and introduces. It does not hold your money or execute your trades.">
      <Cards items={REGULATION} />
      <ul className="ro-list">
        <li><strong>FastOne Global Financial Markets Limited</strong> — regulated by the Financial Services Commission of Mauritius, License C113011860.</li>
        <li><strong>FastOne Global Markets LLC</strong> — UAE CMA licensed promoting and introducing entity.</li>
      </ul>
    </Page>
  );
}

export function JourneyPage() {
  return (
    <Page eyebrow="Company" title="The FOGM journey" lede="From a silver jewellery business in 1991 to a multi-licensed global brand.">
      <ol className="ro-timeline">
        {JOURNEY.map((item) => (
          <li key={item.title}><span>{item.year}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>
        ))}
      </ol>
    </Page>
  );
}

export function EducationPage() {
  const { to } = useOption();
  return (
    <Page eyebrow="Education" title="Learn the craft. Keep the edge." lede="Guides from first principles through strategy, risk and trading psychology.">
      <div className="ro-index">
        {EDUCATION_ORDER.map((slug, i) => {
          const article = EDUCATION_ARTICLES[slug];
          return (
            <Link key={slug} to={to(`/education/${slug}`)}>
              <span>0{i + 1}</span>
              <div><h3>{article.name}</h3><p>{article.summary}</p></div>
              <em>{article.level}</em>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const { to } = useOption();
  const article = EDUCATION_ARTICLES[slug];
  if (!article) return <Navigate to={to("/education")} replace />;
  return (
    <Page eyebrow={article.level} title={article.title} lede={article.summary}>
      <div className="ro-prose"><Blocks blocks={article.body} /></div>
    </Page>
  );
}

export function LegalPage() {
  const { to } = useOption();
  return (
    <Page eyebrow="Legal" title="Legal and documents" lede="FOGM publishes its own policies as a promoting and introducing entity. Partner entities publish the terms that apply to accounts opened with them.">
      {LEGAL_ENTITIES.map((entity) => (
        <section key={entity.id}>
          <h2>{entity.name}</h2>
          <p>{entity.licence}</p>
          <div className="ro-index">
            {LEGAL_ORDER.filter((slug) => LEGAL_DOCS[slug]?.entity === entity.id).map((slug) => (
              <Link key={slug} to={to(`/legal/${slug}`)}>
                <span />
                <div><h3>{LEGAL_DOCS[slug].name}</h3><p>{LEGAL_DOCS[slug].summary}</p></div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </Page>
  );
}

export function LegalDocPage() {
  const { slug } = useParams();
  const { to } = useOption();
  const doc = LEGAL_DOCS[slug];
  if (!doc) return <Navigate to={to("/legal")} replace />;
  return (
    <Page eyebrow="Legal" title={doc.name} lede={doc.summary}>
      <div className="ro-prose"><Blocks blocks={doc.body} /></div>
    </Page>
  );
}

export function PartnersPage() {
  return (
    <Page eyebrow="Partners" title="Earn up to 75% of the revenue" lede="Introduce traders. When they open an account and trade with a partner broker, you earn from the revenue they generate.">
      <Cards items={PARTNERS.how} />
      <Cards items={PARTNERS.why} />
      <a className="ro-btn ro-btn--solid" href={REGISTER_URL}>Apply as a partner</a>
    </Page>
  );
}

export function LiquidityPage() {
  return (
    <Page eyebrow="Liquidity" title="Institutional liquidity and direct pricing" lede="Through regulated partner brokers, clients reach bank-grade execution.">
      <Cards items={LIQUIDITY.pillars} />
      <Cards items={LIQUIDITY.services} />
      <ul className="ro-list">{LIQUIDITY.connectivity.map((item) => <li key={item}>{item}</li>)}</ul>
    </Page>
  );
}

export function FaqsPage() {
  return (
    <Page eyebrow="Support" title="Frequently asked questions" lede="How introducing works, where accounts sit, and who holds the money.">
      {FAQ_GROUPS.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {group.items.map((item) => (
            <details key={item.q} className="ro-faq">
              <summary>{item.q}</summary>
              {item.a && <p>{item.a}</p>}
              {item.list && <ul>{item.list.map((line) => <li key={line}>{line}</li>)}</ul>}
            </details>
          ))}
        </section>
      ))}
      <Cards items={FAQ_DISCLOSURES} />
    </Page>
  );
}

export function ContactPage() {
  return (
    <Page eyebrow="Company" title="Contact us" lede="Office, email and phone for FastOne Global Markets LLC in Dubai.">
      <Cards items={CONTACT} />
      <p><a href="mailto:Support@fogm.com">Support@fogm.com</a><br /><a href="tel:+971521651531">+971 52 165 1531</a></p>
    </Page>
  );
}

export function ComplaintsPage() {
  const { to } = useOption();
  return (
    <Page eyebrow="Company" title="Complaints" lede="If something about our introducing service is wrong, tell us. We handle complaints promptly and in line with our regulatory obligations.">
      <Cards items={COMPLAINTS} />
      <p>Email <a href="mailto:Support@fogm.com">Support@fogm.com</a> with the subject "Complaint", or call <a href="tel:+971521651531">+971 52 165 1531</a>.</p>
      <Link className="ro-textlink" to={to("/contact")}>Contact the team</Link>
    </Page>
  );
}

export function MissingPage() {
  const { to } = useOption();
  return (
    <Page title="Page not in this option" lede="That address is not part of this prototype.">
      <Link className="ro-btn ro-btn--solid" to={to("/")}>Back home</Link>
    </Page>
  );
}
