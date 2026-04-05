import Header from "../components/Header";
import TitleArea from "../components/TitleArea";
import PricingTable from "../components/PricingTable";
import CtaBox from "../components/CtaBox1";
import { handleRedirect } from "../lib/redirectLocationHandler";
import InstantAccount from "../components/InstantAccount";
import Howtogetstarted from "../components/Howtogetstarted";
import { useState } from "react";
import { BiDownArrow } from "react-icons/bi";

const faqData = [
  {
    q: "What is the maximum lot size for trading during night time?",
    a: `The maximum lot size available is fixed at 20 lots per position from 21:00 to 06:59 GMT+0 across all FOGM account types, for all crypto and indices, and for the following commodities: UKOIL, USOIL, XNGUSD, XAUUSD, XAGUSD, XAGAUD, XAGGBP, XAGEUR, XPUSD, XPTUSD, XALUSD, XCUUSD, XZNUSD, XPBUSD. XNIUSD comes with 10 lots per position. All other instruments, except the above, come with a night time max lot of 60 lots.`,
  },
  {
    q: "Do you offer Futures?",
    a: `Yes, at Source feed from the most optimum source available which varies usually between 0.20-0.30 Cents and has the best execution and speed`,
  },
];
function AccountComparison() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Trading", href: "" },
    { name: "Account Comparison" },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleRedirect(isLogin);
  };

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <>
      <div className="bg-[#030B20] text-white min-h-screen px-4 lg:px-16 py-10 relative">
        <img
          src="/images/bg-shadow.png"
          alt=""
          className="absolute w-full top-0 left-0"
        />
        <Header />
        <div className="max-w-7xl mx-auto text-center">
          <TitleArea
            title="ACCOUNT COMPARISON"
            description="Explore our account types and choose the one that best fits your trading goals."
            breadcrumbPaths={breadcrumbPaths}
          />
        </div>
        <div className="relative">
          <PricingTable />
        </div>

        <section className="my-10 flex items-center justify-center relative">
          <Howtogetstarted />
        </section>

        {/* still confuse */}
        <CtaBox
          heading="Still confused which account to choose ?"
          description="Talk to our sales expert now"
          buttonText="Live Chat"
          buttonImage="/images/icons/chat.png"
          sectionColor="#1368A6"
          opacity="20"
        />
        <div className="rounded-md bg-[#101A24]  flex items-center justify-center p-6 mt-4 lg:mt-8">
          <div className="max-w-4xl w-full text-gray-100">
            <h2 className="text-center text-3xl font-semibold mb-8">
              Frequently Asked <span className="text-blue-400">Questions</span>
            </h2>

            <div className="space-y-3">
              {faqData?.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#0000004d] rounded-xl border border-[#1e2b3c] overflow-hidden"
                >
                  <button
                    onClick={() => toggle(i)}
                    className="cursor-pointer w-full flex justify-between items-center px-6 py-4 text-left text-gray-200 hover:text-white focus:outline-none"
                  >
                    <span className="text-sm sm:text-base">{item.q}</span>
                    <BiDownArrow
                      className={`w-5 h-5 transition-transform duration-300 ${
                        openIndex === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`px-6 text-sm text-gray-400 transition-all duration-500 ease-in-out ${
                      openIndex === i
                        ? "max-h-[500px] opacity-100 pb-4"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <InstantAccount />
    </>
  );
}

export default AccountComparison;
