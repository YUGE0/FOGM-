import GoldAnalysis from "../components/GoldAnalysis";
import GoldWidget from "../components/GoldWidget";
import Header from "../components/Header";
import InstantAccount from "../components/InstantAccount";
import MetalsChart from "../components/MetalsChart";
import NewsWidget from "../components/NewsWidget";
import TitleAreaCenter from "../components/TitleAreaCenter";
import { handleRedirectNew } from "../lib/redirectLocationHandler";

const breadcrumbPaths = [
  { name: "Home", href: "/" },
  { name: "Gold Live", href: "" },
];
function Insights() {
  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleRedirectNew(isLogin);
  };
  return (
    <>
      <Header />
      <div className="bg-[#030B20]">
        <TitleAreaCenter
          title="Gold Trading - XAUUSD "
          description="View indicative pricing and leverage information for XAU/USD."
          breadcrumbPaths={breadcrumbPaths}
          defaultWidth={false}
        />
        <div className="container mx-auto mb-10 lg:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 py-5 my-5 lg:my-10">
            <div className="bg-gradient-to-br from-[#4575FF] to-[#92AEFF] p-0.5 h-full rounded-md">
              <div className="bg-[#030B20] rounded h-full flex items-center">
                <GoldWidget />
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#4575FF] to-[#92AEFF] p-0.5 h-[450px] rounded-md">
              <div className="bg-[#030B20] h-full rounded">
                <GoldAnalysis />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] items-stretch gap-5 lg:h-80">
            <div className="bg-gradient-to-br from-[#4575FF] to-[#92AEFF] p-0.5 h-full rounded-md">
              <div className="flex flex-col bg-[#030B20] h-full rounded">
                <MetalsChart />
                <button
                  onClick={(e) => {
                    handleLinkClick(e, false);
                    navigate("#");
                  }}
                  className="bg-gradient-to-r from-[#C6D5FF] to-[#698FFF] hover:opacity-90 hover:text-white text-black px-10 py-2 rounded transition cursor-pointer my-4 w-fit self-center"
                >
                  Start Trading
                </button>
              </div>
            </div>
            <div className="h-80 lg:h-auto">
              <NewsWidget />
            </div>
          </div>
        </div>
        <InstantAccount />
      </div>
    </>
  );
}

export default Insights;
