import PageHero from "../components/PageHero";
import AccountCards from "../components/AccountCards";
import CtaBand from "../components/CtaBand";
import Btn from "../components/Btn";
import { REGISTER_URL } from "../data/site";
import { cardA, cardNavy, cardP, cx, eyebrow, grid4, h2, h3, lead, num, wrap, wrapM } from "../ui";

export default function Accounts() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Trading", href: "/trading/accounts" }, { name: "Accounts" }]}
        title="Compare our trading accounts."
        description="Three account types for different ways of trading, backed by top-tier liquidity."
      >
        <Btn href={REGISTER_URL} size="lg">Open Account</Btn>
        <Btn to="/#calculator" variant="ghost" size="lg">Margin calculator</Btn>
      </PageHero>

      <section className="relative scroll-mt-[90px] bg-[#08132a] px-6 py-24" data-tone="b">
        <div className={wrapM}>
          <div className="flex flex-col items-center text-center">
            <div className={eyebrow} data-reveal>Accounts</div>
            <h2 className={h2} data-reveal>Three accounts. One for every style.</h2>
            <p className={cx(lead, "mx-auto")} data-reveal>All accounts trade on MT4 and MT5, with a 0.01 lot minimum trade size.</p>
          </div>
          <div className="mt-10">
            <AccountCards />
          </div>
        </div>
      </section>

      <section className="relative scroll-mt-[90px] bg-[#0c1830] px-6 py-24" data-tone="a">
        <div className={wrap}>
          <div className={eyebrow} data-reveal>How to get started</div>
          <h2 className={h2} data-reveal>Four steps from sign-up to your first trade.</h2>
          <p className={lead} data-reveal>Sign up, verify, fund and trade.</p>
          <div className={cx(grid4, "mt-10")}>
            <div className={cx(cardA, "rounded-[28px]")} data-reveal><div className={num}>01</div><div className={cx(h3, "mt-7")}>Open account</div><p className={cardP}>Sign up with your name, email and password.</p></div>
            <div className={cx(cardA, "rounded-[28px]")} data-reveal><div className={num}>02</div><div className={cx(h3, "mt-7")}>KYC</div><p className={cardP}>Upload proof of identity and address.</p></div>
            <div className={cx(cardA, "rounded-[28px]")} data-reveal><div className={num}>03</div><div className={cx(h3, "mt-7")}>Fund</div><p className={cardP}>Fund your account by bank transfer, card, Skrill or USDT.</p></div>
            <div className={cx(cardNavy, "rounded-[28px]")} data-reveal><div className={num}>04</div><div className={cx(h3, "mt-7")}>Start trading</div><p className={cx(cardP, "text-[#c3cfe6]")}>Place your first trade on desktop or mobile.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Still not sure which account to choose?"
        text="Talk to our team and we’ll help you choose."
        buttonText="Contact Us"
        buttonHref="/contact"
        secondaryText="Open Account"
        secondaryHref={REGISTER_URL}
      />
    </>
  );
}
