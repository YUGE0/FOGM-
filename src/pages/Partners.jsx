import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import { REGISTER_URL } from "../data/site";

const howItWorks = [
  { title: "Refer traders", text: "Introduce traders. When they open an account and trade, you start earning." },
  { title: "Earn as they trade", text: "Up to 75% of the revenue from each active trader you refer: fees, spreads and commissions." },
  { title: "Continuous income", text: "Your income continues for as long as your traders stay active." },
];

const steps = [
  { title: "Register", text: "Fill in a short form. We review it the same day." },
  { title: "Refer", text: "Get your tracking link and marketing tools." },
  { title: "Earn rewards", text: "Refer traders and earn as soon as they trade.", navy: true },
];

const whyPartner = [
  { title: "High payouts", text: "A revenue share of up to 75%." },
  { title: "Advanced trading environment", text: "Top-tier trading tools, competitive spreads and leverage up to 1:500 for your clients." },
  { title: "Comprehensive support", text: "Marketing materials, a dedicated account manager and daily market analysis." },
  { title: "Transparent reporting", text: "Detailed reports that track your referrals and earnings in real time." },
];

export default function Partners() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company", href: "/company/about" }, { name: "Partners" }]}
        title="Earn up to 75% of our revenue."
        description="Our Introducing Broker programme pays you a share of the revenue from the traders you refer. The more they trade, the more you earn."
      >
        <a href={REGISTER_URL} className="btn btn--primary btn-lg" target="_blank" rel="noopener noreferrer" data-fx>
          Create Partner Account
        </a>
        <Link to="/contact" className="btn btn--ghost btn-lg" data-fx>
          Talk to us
        </Link>
      </PageHero>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">How it works</div>
          <h2 className="h2">Referrals that lead to real rewards.</h2>
          <div className="grid g3 mt40">
            {howItWorks.map((h) => (
              <div className="vcard" key={h.title}>
                <div className="h3">{h.title}</div>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-a">
        <div className="wrap">
          <div className="eyebrow">Get started</div>
          <h2 className="h2">Three steps to becoming a partner.</h2>
          <p className="lead">Join the IB programme and grow with our support and tools.</p>
          <div className="grid g3 mt40">
            {steps.map((s, i) => (
              <div className={`vcard${s.navy ? " navy" : ""}`} key={s.title} style={{ borderRadius: 28 }}>
                <div className="num">0{i + 1}</div>
                <div className="h3" style={{ marginTop: 28 }}>{s.title}</div>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec bg-b">
        <div className="wrap">
          <div className="eyebrow">Why partner with us</div>
          <h2 className="h2">A commission structure that pays.</h2>
          <p className="lead">A commission structure built for consistent revenue.</p>
          <div className="grid g4 mt40">
            {whyPartner.map((w) => (
              <div className="vcard" key={w.title}>
                <div className="h3">{w.title}</div>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Join our network of successful IBs"
        text="For individuals and companies alike."
        buttonText="Partner with us"
        buttonHref={REGISTER_URL}
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
