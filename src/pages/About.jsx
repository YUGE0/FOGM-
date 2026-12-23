import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { REGISTER_URL } from "../data/site";
import { card, cardA, cardGlass, cardNavy, cardP, cx, eyebrow, grid2, grid3, h2, h3, wrap } from "../ui";

const pillars = [
  {
    title: "Our strategy",
    text: "We grow through hands-on client support, compliant workflows and commercial terms tailored to each partner.",
  },
  {
    title: "Our vision",
    text: "To be the provider of choice, known for putting clients first, easy platform access, compliance and steady innovation.",
  },
  {
    title: "Our values",
    text: "Integrity, innovation, teamwork and full transparency with every client and partner.",
    navy: true,
  },
];

export default function About() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Company", href: "/company/about" }, { name: "About Fastone" }]}
        title="About Fastone Markets."
        description="An International Business Company, part of a global financial group."
      >
        <Btn href={REGISTER_URL} size="lg">Open an Account</Btn>
        <Btn to="/partners" variant="ghost" size="lg">Become a Partner</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={cx(wrap, grid2, "items-start")}>
          <div>
            <div className={eyebrow} data-reveal>Our heritage</div>
            <h2 className={h2} data-reveal>International experience across three regions.</h2>
          </div>
          <div className="text-[17px] leading-[1.75] text-[#c3cfe6]">
            <p data-reveal>Active across Europe, MENA and Southeast Asia. We offer transparent, low-latency trading and introducing broker solutions.</p>
            <p className="mt-4" data-reveal>
              Today the group covers global multi-asset markets from a single account: currencies,
              precious metals, energy, indices, futures and crypto, all on MetaTrader 4 and MetaTrader 5.
            </p>
            <p className="mt-4" data-reveal>
              Our senior team brings over 25 years of combined experience in brokerage operations, risk
              and compliance, and works closely with Introducing Brokers and institutional partners
              worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>What drives us</div>
          <h2 className={h2} data-reveal>Strategy, vision and values.</h2>
          <div className={cx(grid3, "mt-10")}>
            {pillars.map((p) => (
              <div className={p.navy ? cardNavy : cardA} key={p.title} data-reveal>
                <div className={h3}>{p.title}</div>
                <p className={cx(cardP, p.navy && "text-[#c3cfe6]")}>{p.text}</p>
              </div>
            ))}
          </div>
          <div className={cx(cardGlass, "mt-10 flex flex-wrap items-center justify-between gap-5")} data-reveal>
            <div>
              <div className={cx(eyebrow, "mb-0 text-[12px]")}>Legal &amp; corporate information</div>
              <p className="mt-2 max-w-[720px] text-[15px] leading-[1.6] text-[#a3b3d1]">
                This website is owned and operated by Fastone Markets Limited, an International Business
                Company. Its registration number and registered office are shown in the footer of every page.
              </p>
            </div>
            <Btn to="/legal" variant="ghost" size="sm">Legal &amp; Documents</Btn>
          </div>
        </div>
      </section>

      <CtaBand
        title="Get started with Fastone"
        text="Open an account or become a partner today."
        secondaryText="Become a Partner"
        secondaryHref="/partners"
      />
    </>
  );
}
