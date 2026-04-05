import Header from "../components/Header";
import TradingTools from "../components/TradingTools";
import WhyTrade from "../components/WhyTrade";
import MarketHeaderSection from "../components/MarketHeaderSection";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";

// const benefits = [
//   <>
//     <strong>
//       Gain access to top-performing US stocks like Apple, Amazon, and Tesla
//     </strong>{" "}
//     to diversify your portfolio.
//   </>,
//   <>
//     <strong>
//       Receive dividend payouts on eligible shares
//     </strong>{" "}
//     even when trading CFDs.
//   </>,
//   <>
//     <strong>
//       Maximize your trading potential with leverage
//     </strong>{" "}
//     allowing you to control larger positions with minimal capital.
//   </>,
//   <>
//     <strong>
//       Trade with minimal upfront investment
//     </strong>{" "}
//     making share trading more cost-effective and accessible.
//   </>,
//   <>
//     <strong>
//       Take advantage of market fluctuations
//     </strong>{" "}
//     by holding both long and short positions on the same share.
//   </>,
//   <>
//     <strong>
//       Avoid additional costs with zero overnight fees
//     </strong>{" "}
//     for your share trading positions.
//   </>,
// ];

const benefits = [
  <>
    <strong>
      Trade major and minor forex pairs, metals, and other instruments
    </strong>{" "}
    including CFD, indices, metals, and energy.
  </>,
  <>
    <strong>Raw spreads from 0.0 pips</strong> with minimal commissions and no
    hidden charges.
  </>,
  <>
    <strong>Leverage up to 1:500</strong> for enhanced trading potential.
  </>,
  <>
    <strong>Fast execution</strong> and <strong>deep liquidity</strong> for
    optimal trading conditions.
  </>,
  <>
    <strong>24/7 customer support</strong> for your convenience.
  </>,
  <>
    <strong>Internationally recognized and regulated broker</strong> ensuring
    security and reliability.
  </>,
];

function CFD() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Markets", href: "" },
    { name: "CFD" },
  ];
  const imagepath = "/images/CDF.png";
  return (
    <div className="relative">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute w-full top-0 left-0 "
      />
      <Header />
      <div className="bg-[#030B20] py-6 md:py-10">
        <div className="container mx-auto text-center">
          <TitleArea breadcrumbPaths={breadcrumbPaths} />
        </div>
      </div>
      <MarketHeaderSection
        title={"Diversify your investment portfolio by trading CFD on forex"}
        imagepath={imagepath}
        alt="CFD"
      />
      <WhyTrade title="Why trade CFD with FOGM?" benefits={benefits} />
      <TradingTools />
      <InstantAccount />
    </div>
  );
}

export default CFD;
