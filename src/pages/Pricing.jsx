import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { REGISTER_URL } from "../data/site";
import { card, cardA, cardP, cx, eyebrow, grid3, grid4, h2, h3, wrap } from "../ui";

const stats = [
  { value: "98%", label: "of trades executed in less than 0.1 seconds" },
  { value: "99.5%", label: "of orders filled at the requested price" },
  { value: "99.9%", label: "of market orders executed instantly" },
  { value: "99%+", label: "platform uptime" },
];

const advantages = [
  { title: "Fast execution", text: "Over 98% of trades executed in less than 0.1 seconds." },
  { title: "Filled at your price", text: "99.5% of orders filled at the requested price, backed by deep liquidity." },
  { title: "Trade with confidence", text: "No hidden fees. What you see is what you pay." },
  { title: "Always in control", text: "99.9% of market orders executed instantly." },
  { title: "Uninterrupted trading", text: "Over 99% uptime." },
  { title: "Trusted reliability", text: "Consistent execution on every order." },
];

export default function Pricing() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading", href: "/trading/accounts" }, { name: "Pricing & Execution" }]}
        title="No dealing desk. Straight to the market."
        description="Deep liquidity and fast, precise execution. Your orders go straight to the market."
      >
        <Btn href={REGISTER_URL} size="lg">Open Account</Btn>
        <Btn to="/contact" variant="ghost" size="lg">Contact Us</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Execution in numbers</div>
          <h2 className={h2} data-reveal>Built for speed and accuracy.</h2>
          <div className={cx(grid4, "mt-10")}>
            {stats.map((s) => (
              <div className={card} key={s.label} data-reveal>
                <div className="font-mono text-[clamp(32px,4vw,44px)] font-semibold tracking-[-0.04em] text-white">{s.value}</div>
                <div className="mt-1.5 text-[14px] leading-[1.45] text-[#a3b3d1]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>Execution</div>
          <h2 className={h2} data-reveal>What NDD execution means for you.</h2>
          <div className={cx(grid3, "mt-10")}>
            {advantages.map((a) => (
              <div className={cardA} key={a.title} data-reveal>
                <div className={h3}>{a.title}</div>
                <p className={cardP}>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Start trading now"
        text="Open an account and trade with NDD execution."
        buttonText="Open Account"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
