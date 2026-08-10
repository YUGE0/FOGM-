import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";

const advantages = [
  {
    title: "75+ instruments",
    text: "Multiple options to choose from — currencies, bullion, CFDs, indices. You name it, we have it.",
  },
  {
    title: "Competitive spreads",
    text: "The spreads we offer are unbeatable. Our raw spreads mean really raw spreads.",
  },
  {
    title: "Sharp trading execution",
    text: "The accuracy and speed of execution at FOGM will surprise you. Come and experience it for yourself.",
  },
  {
    title: "Trusted & regulated broker",
    text: "Authorised and regulated by the CMA, with a significant presence in Europe, MENA and South East Asia and 25+ years of aggregate management experience.",
  },
  {
    title: "Powerful trading terminals",
    text: "Trade on the world's most popular platforms — MT4 and MT5 — plus EA and AI tools.",
  },
  {
    title: "Customer experience",
    text: "24/7 customer support services available throughout the year.",
  },
];

export default function WhyFastone() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company" }, { name: "Why FOGM" }]}
        title="The advantages of trading with FOGM"
        description="Once you start trading with us, you'll see why traders stay — here are the reasons."
      />

      <section className="section">
        <div className="container">
          <div className="feature-grid">
            {advantages.map((a) => (
              <div className="feature-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
