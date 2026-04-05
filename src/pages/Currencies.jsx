import Header from "../components/Header";
import PriceTicker from "../components/PriceTicker";
import TradingTools from "../components/TradingTools";
import WhyTrade from "../components/WhyTrade";
import MarketHeaderSection from "../components/MarketHeaderSection";
import TitleArea from "../components/TitleArea";
import InstantAccount from "../components/InstantAccount";
import CurrencyAnimation from "../assets/CurrencyAnimation.json";

const benefits = [
  <>
    <strong className="">Trade over +30 currencies pairs</strong>
  </>,
  <>
    <strong>Forex traders benefit from spreads</strong> starting from 0.0 on
    Elite A/C , enabling trading at lower cost.
  </>,
  <>
    <strong>Maximize your trading potential</strong> with leverage of up to
    1:500.
  </>,
  <>
    <strong>Trade without paying </strong> any additional commission fees.
  </>,
  <>
    <strong>
      Tools such as negative balance protection, price alerts, & stop-loss{" "}
    </strong>{" "}
    help effectively manage and mitigate risks.
  </>,
  <>
    <strong>Enjoy superior execution </strong> with access to deep liquidity
    from leading banks
  </>,
];
// const benefits = [
//   <>
//     <strong className="">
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

function Currencies() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Markets", href: "" },
    { name: "Currencies" },
  ];

  const imagepath = "/images/currencyimage.png";
  return (
    <div className="relative">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute  top-0 left-0 w-full"
      />
      <div className="relative">
        <PriceTicker />
      </div>
      <Header />
      <div className="bg-[#030B20] py-6 md:py-10">
        <div className="container mx-auto text-center">
          <TitleArea breadcrumbPaths={breadcrumbPaths} />
        </div>
      </div>
      <MarketHeaderSection
        title={"Diversify your investment portfolio by trading CFDS on forex"}
        imagepath={imagepath}
        animation={CurrencyAnimation}
        alt="currencies"
      />
      <WhyTrade
        title="Why trade Currencies with FOGM?"
        benefits={benefits}
      />
      <TradingTools />
      <InstantAccount />
    </div>
  );
}

export default Currencies;
