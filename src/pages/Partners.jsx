import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { REGISTER_URL } from "../data/site";
import { card, cardA, cardNavy, cardP, cx, eyebrow, grid3, grid4, h2, h3, lead, num, wrap } from "../ui";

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
        <Btn href={REGISTER_URL} size="lg">Create Partner Account</Btn>
        <Btn to="/contact" variant="ghost" size="lg">Talk to us</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>How it works</div>
          <h2 className={h2} data-reveal>Referrals that lead to real rewards.</h2>
          <div className={cx(grid3, "mt-10")}>
            {howItWorks.map((h) => (
              <div className={card} key={h.title} data-reveal>
                <div className={h3}>{h.title}</div>
                <p className={cardP}>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Get started</div>
          <h2 className={h2} data-reveal>Three steps to becoming a partner.</h2>
          <p className={lead} data-reveal>Join the IB programme and grow with our support and tools.</p>
          <div className={cx(grid3, "mt-10")}>
            {steps.map((s, i) => (
              <div className={cx(s.navy ? cardNavy : cardA, "rounded-[28px]")} key={s.title} data-reveal>
                <div className={num}>0{i + 1}</div>
                <div className={cx(h3, "mt-7")}>{s.title}</div>
                <p className={cx(cardP, s.navy && "text-[#c3cfe6]")}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Why partner with us</div>
          <h2 className={h2} data-reveal>A commission structure that pays.</h2>
          <p className={lead} data-reveal>A commission structure built for consistent revenue.</p>
          <div className={cx(grid4, "mt-10")}>
            {whyPartner.map((w) => (
              <div className={card} key={w.title} data-reveal>
                <div className={h3}>{w.title}</div>
                <p className={cardP}>{w.text}</p>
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
