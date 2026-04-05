import Header from "../components/Header";
import TradingTools from "../components/TradingTools";
import WhyTrade from "../components/WhyTrade";
import MarketHeaderSection from "../components/MarketHeaderSection";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";

const benefits = [
  <>
    <strong>
      Trade with flexible lot sizes starting from just 1 oz of gold and 50 oz of
      silver{" "}
    </strong>
    , making it easy to manage your investments.
  </>,
  <>
    <strong>Enjoy Seamless trading</strong> with no requotes, enuring fast and
    efficient order execution.
  </>,
  <>
    <strong>Take advantage of market opportunities</strong> by holding both long
    and short positions in a single account
  </>,
  <>
    <strong>Experience ultra-low latency</strong> for faster trade executions
    and enhanced market responsiveness.
  </>,
  <>
    <strong>Benefit from highly liquid markets</strong>, ensuring quick entry
    and exit points for your trades.
  </>,
  <>
    <strong>Maximize your trading potential</strong> with competitive spreads
    that offer better pricing and lower costs.
  </>,
];
// const benefits = [
//   <>
//     <strong>
//       Trade major and minor forex pairs, metals, and other instruments
//     </strong>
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

function Metals() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Markets", href: "" },
    { name: "Metals" },
  ];
  const imagepath = "/images/metal.png";
  return (
    <div className="relative">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute top-0 left-0 w-full object-cover"
      />
      <Header />
      <div className="bg-[#030B20] py-10">
        <div className="container mx-auto text-center">
          <TitleArea breadcrumbPaths={breadcrumbPaths} />
        </div>
      </div>
      <MarketHeaderSection
        title="Trade CFDs on spot and metals, Take advantage of volatility in gold, silver, oil and natural gas."
        imagepath={imagepath}
        alt="metals"
      />
      <WhyTrade
        title="Why trade Precious Metals with FOGM?"
        benefits={benefits}
      />
      <TradingTools />
      <InstantAccount />
    </div>
  );
}

export default Metals;
