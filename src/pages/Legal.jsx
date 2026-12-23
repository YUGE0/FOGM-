import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { card, cardGlass, cardLink, cardP, cx, eyebrow, go, grid4, h3, wrap, wrapM } from "../ui";

const docs = [
  {
    href: "/legal/risk-warning",
    name: "Risk Disclosure Notice",
    summary: "The risks of leveraged OTC products such as CFDs and rolling spot contracts.",
  },
  {
    href: "/legal/data-protection",
    name: "Data Protection Policy",
    summary: "How we collect, use, share, store and protect your personal data, and our use of cookies.",
  },
  {
    href: "/legal#restricted",
    name: "Service Availability",
    summary: "Where our services are offered and how eligibility is confirmed.",
  },
  {
    href: "/complaints",
    name: "Complaints",
    summary: "How to raise a complaint and how quickly we respond.",
  },
];

export default function Legal() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Legal & Documents" }]}
        title="Legal & documents."
        description="Corporate information, risk disclosures and policies for Fastone Markets Limited. Please read them before you open an account."
      />

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 pt-16 pb-24" data-tone="b">
        <div className={wrap}>
          <div className={cx(cardGlass, "rounded-[28px]")} data-reveal>
            <div className={cx(eyebrow, "mb-0 text-[12px]")}>Legal &amp; corporate information</div>
            <p className="mt-2.5 max-w-[900px] text-[16px] text-[#DCE4F2]">
              This website is owned and operated by Fastone Markets Limited, an International Business
              Company. Its registration number and registered office are shown in the footer of every page.
            </p>
          </div>
          <div className={cx(grid4, "mt-6")}>
            {docs.map((doc) => (
              <Link key={doc.name} to={doc.href} className={cx(card, cardLink, "rounded-[28px]")} data-reveal>
                <div>
                  <div className={h3}>{doc.name}</div>
                  <p className={cardP}>{doc.summary}</p>
                </div>
                <span className={go}>Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24 text-[17px] leading-[1.75] text-[#c3cfe6]" data-tone="a" id="restricted">
        <div className={wrapM}>
          <h2 className="text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white" data-reveal>Service availability</h2>
          <p className="mt-4" data-reveal>
            Fastone serves clients in many countries around the world. Our services are offered only
            where local law and regulation allow, so they are not available in every jurisdiction.
          </p>
          <p className="mt-4" data-reveal>
            Your country of residence is checked when you register, as part of identity verification.
            If we are unable to open an account where you live, we will let you know during registration.
          </p>
          <p className="mt-4" data-reveal>
            Availability can change as regulations change. To check whether we can serve you before you
            apply, <Link to="/contact">contact our team</Link>.
          </p>

          <h2 className="mt-14 text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white" data-reveal>Risk warning</h2>
          <p className="mt-4" data-reveal>
            Trading leveraged over-the-counter (OTC) products, including Contracts for Differences
            (CFDs) and rolling spot foreign exchange contracts, carries a high level of risk to your
            capital and may not be suitable for all investors. Leverage can work both to your advantage
            and disadvantage, and you may lose all of your invested capital. Before deciding to trade,
            you should carefully consider your investment objectives, level of experience, and risk
            appetite, and read our full <Link to="/legal/risk-warning">Risk Disclosure Notice</Link> and
            Client Agreement. Do not invest money you cannot afford to lose.
          </p>

          <h2 className="mt-14 text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white" data-reveal>Regional restrictions</h2>
          <p className="mt-4" data-reveal>
            Fastone Markets Limited does not provide services to FATF blacklist countries and any
            jurisdiction where the licensee is restricted/prohibited to provide its services and other
            jurisdiction currently subject to comprehensive international sanctions. See{" "}
            <a href="#restricted">service availability</a>.
          </p>

          <h2 className="mt-14 text-[clamp(26px,3vw,34px)] font-semibold leading-[1.15] tracking-[-0.03em] text-white" data-reveal>Disclaimer</h2>
          <p className="mt-4" data-reveal>
            Information on this site is not directed at residents in any country or jurisdiction where
            such distribution or use would be contrary to local law or regulation. You are strongly
            advised to obtain independent financial, legal and tax advice before proceeding with any
            currency or spot metals trade. Nothing in this site should be read or construed as
            constituting advice on the part of FASTONE MARKETS LIMITED or any of its affiliates,
            directors, officers or employees.
          </p>
        </div>
      </section>
    </>
  );
}
