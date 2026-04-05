import Header from "../components/Header";
import TradingTools from "../components/TradingTools";
import WhyTrade from "../components/WhyTrade";
import MarketHeaderSection from "../components/MarketHeaderSection";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";

const benefits = [
  <>
    <strong>Focus on the overall performance of entire sectors</strong> rather
    than individual stocks.
  </>,
  <>
    <strong>Indices provide a snapshot of the health</strong> of various
    financial market segments.
  </>,
  <>
    <strong>Spread your exposure across multiple assets</strong> to offset
    volatility in a single area.
  </>,
  <>
    <strong>Trade CFD indices</strong> to capitalize on both market upswings and
    downturns.
  </>,
  <>
    <strong>Take advantage of market movements</strong> driven by geopolitical
    or economic developments.
  </>,
  <>
    <strong>
      Trade instruments featuring the world’s most influential companies
    </strong>
    .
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

function Indices() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Markets", href: "" },
    { name: "Indices" },
  ];

  const imagepath = "/images/indices.png";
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
        title={
          "Trade various indices covering the US market, eurozone and emerging markets."
        }
        imagepath={imagepath}
        alt="Indicies"
      />
      <WhyTrade title="Why trade Indices with FOGM?" benefits={benefits} />
      <TradingTools />
      <InstantAccount />
    </div>
  );
}

export default Indices;
