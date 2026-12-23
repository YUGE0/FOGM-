import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { REGISTER_URL } from "../data/site";
import { card, cardP, cx, eyebrow, grid3, h2, h3, wrap } from "../ui";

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
        <Btn href={REGISTER_URL} size="lg">Open Account</Btn>
        <Btn to="/contact" variant="ghost" size="lg">Contact Us</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Six reasons</div>
          <h2 className={h2} data-reveal>Why traders choose us.</h2>
          <div className={cx(grid3, "mt-10")}>
            {advantages.map((a) => (
              <div className={card} key={a.title} data-reveal>
                <div className={h3}>{a.title}</div>
                <p className={cardP}>{a.text}</p>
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
