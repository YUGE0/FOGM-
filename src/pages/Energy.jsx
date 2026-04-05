import Header from "../components/Header";
import TradingTools from "../components/TradingTools";
import WhyTrade from "../components/WhyTrade";
import MarketHeaderSection from "../components/MarketHeaderSection";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";

const benefits = [
  <>
    <strong>Enjoy competitive trading costs</strong> with minimal commission
    fees.
  </>,
  <>
    <strong>Trade without rollover or overnight fees</strong> for a worry-free
    trading experience.
  </>,
  <>
    <strong>Access energy markets</strong> with minimal capital investment.
  </>,
  <>
    <strong>Capitalize on high market volatility</strong> in energy trading
    opportunities.
  </>,
  <>
    <strong>Benefit from seamless trade execution</strong> supported by robust
    liquidity.
  </>,
  <>
    <strong>Forex traders enjoy spreads starting from 0.0</strong> on Elite
    accounts, enabling lower trading costs.
  </>,
];
// const benefits = [
//   <>
//     <strong>
//       Trade major and minor forex pairs, metals, and other instruments
//     </strong>{" "}
//     including cfds, indices, metals, and energy.
//   </>,
//   <>
//     <strong>Raw spreads from 0.0 pips</strong> with minimal commissions and no
//     hidden charges.
//   </>,
//   <>
//     <strong>Leverage up to 1:500</strong> for enhanced trading potential.
//   </>,
//   <>
//     <strong>Fast execution</strong> and <strong>deep liquidity</strong> for
//     optimal trading conditions.
//   </>,
//   <>
//     <strong>24/7 customer support</strong> for your convenience.
//   </>,
//   <>
//     <strong>Internationally recognized and regulated broker</strong> ensuring
//     security and reliability.
//   </>,
// ];

function Energy() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Markets", href: "" },
    { name: "Energy" },
  ];

  const imagepath = "/images/energy.png";
  return (
    <>
      <div className="relative">
        <img
          src="/images/bg-shadow.png"
          alt=""
          className="absolute  top-0 left-0 w-full"
        />
        <Header />
        <div className="bg-[#030B20] py-6 md:py-10">
          <div className="container mx-auto text-center">
            <TitleArea breadcrumbPaths={breadcrumbPaths} />
          </div>
        </div>
        <MarketHeaderSection
          title={
            "Trade CFDs on Spot Energy such as Brent oil, WTI and Natural Gas and diversify your portfolio."
          }
          imagepath={imagepath}
          alt="Energy"
        />
        <WhyTrade title="Why trade Energy with FOGM?" benefits={benefits} />
        <TradingTools />
        <InstantAccount />
      </div>
    </>
  );
}

export default Energy;
