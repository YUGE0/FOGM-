import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const advantages = [
  { title: "75+ instruments", text: "Currencies, bullion, indices and more CFDs." },
  { title: "Competitive spreads", text: "Raw spreads that are actually raw." },
  { title: "Sharp trading execution", text: "Fast, accurate execution." },
  {
    title: "Global presence",
    text: "Present in Europe, MENA and South East Asia, with 25+ years of combined management experience.",
  },
  { title: "Powerful trading terminals", text: "MT4 and MT5, plus EA and AI tools." },
  { title: "Customer experience", text: "Customer support 24/7, all year round." },
];

export default function WhyFastone() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company", href: "/company/about" }, { name: "Why Choose Us" }]}
        title="The advantages of trading with Fastone."
        description="The main reasons clients choose us."
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Open Account
        </a>
        <Link to="/contact" className="btn btn--ghost btn-lg" data-fx>
          Contact Us
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">Six reasons</div>
          <h2 className="h2">Why traders choose us.</h2>
          <div className="grid g3 mt40">
            {advantages.map((a) => (
              <div className="vcard" key={a.title}>
                <div className="h3">{a.title}</div>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to start trading?"
        text="Open an account in minutes."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
