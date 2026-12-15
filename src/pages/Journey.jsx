import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const milestones = [
  {
    year: "1991",
    category: "Origins",
    title: "The Beginning",
    text: "The journey began in the silver jewellery business, building strong knowledge of precious metals and trading.",
  },
  {
    year: "1994",
    category: "Bullion",
    title: "Bullion and Hedging",
    text: "Gold and silver bullion trading expanded across the country, alongside the use of financial contracts to hedge exposure and fix prices.",
  },
  {
    year: "2003",
    category: "Early exchange markets",
    title: "Supporting MCX",
    text: "FOGM helped MCX, the first commodities exchange in India, by providing significant trading volumes in gold and silver.",
  },
  {
    year: "2005",
    category: "Dubai",
    title: "Dubai Expansion",
    text: "The business moved to Dubai and became a market maker across DGCX, SMX, and GBOT.",
  },
  {
    year: "2006–2018",
    category: "Global presence",
    title: "Trading the world under VIBHS Financials",
    text: "Under the name VIBHS Financials, the company offered CFD and trading products and participated in forex expos across Kuwait, Bahrain, Saudi Arabia, South Africa, Cyprus, Macao, and China.",
  },
  {
    year: "2013–2014",
    category: "Mauritius",
    title: "Mauritius FSC Licence",
    text: "The company obtained its Mauritius FSC licence, enabling it to offer traders higher leverage and expand its international services.",
  },
  {
    year: "2014–2015",
    category: "United Kingdom",
    title: "UK FCA Licence",
    text: "The company obtained an FCA licence in the UK, strengthening its regulatory standing and further expanding its European reach.",
  },
  {
    year: "FOGM",
    category: "Rebrand",
    title: "The Evolution into FOGM",
    text: "VIBHS Financials evolved into FastOne Global Markets, bringing decades of bullion, hedging, market-making, and brokerage experience under one global brand.",
  },
  {
    year: "2025",
    category: "United Arab Emirates",
    title: "Strengthening the UAE Presence",
    text: "FOGM obtained an SCA licence, strengthening its regulatory presence in the UAE.",
  },
];

export default function Journey() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Our Journey" }]}
        title="The FOGM Journey"
        description="From a silver jewellery business in 1991 to a multi-licensed global brand — three decades of bullion, hedging, market-making and brokerage experience."
        watermark="Journey"
      />

      <section className="section">
        <div className="container">
          <ol className="timeline">
            {milestones.map((m, i) => (
              <li key={i} className="timeline__item">
                <div className="timeline__marker" aria-hidden="true" />
                <div className="timeline__year">{m.year}</div>
                <div className="timeline__body">
                  <span className="eyebrow">{m.category}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        kicker="The next chapter"
        title="Build your future on a proven foundation"
        text="Three decades of bullion and brokerage heritage, now at your service."
        buttonText="Open an Account"
      />
    </>
  );
}
