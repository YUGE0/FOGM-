import Header from "../components/Header";
import InstantAccount from "../components/InstantAccount";
import TitleAreaCenter from "../components/TitleAreaCenter";
import StratergyAnimation from "../assets/StratergyAnimation.json";
import { useInView } from "react-intersection-observer";
import Lottie from "lottie-react";
import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";

function AboutFastone() {
  const { ref, inView } = useInView({
    triggerOnce: false, // play once
    threshold: 0.5, // 50% of element should be visible
  });

  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Company", href: "" },
    { name: "About FOGM" },
  ];
  return (
    <>
      <Header />
      <div className="bg-[#030B20]">
        <TitleAreaCenter
          title="About FOGM"
          description="FOGM Limited (FOGM), Incorporated in 2013, is a Mauritius based broker authorised and regulated by the Financial Services Commission (the “FSC”). FOGM Offer retail and professional customers around the globe with CFD Trading and related services. We are indeed able to provide Equity and algorithmic trade through partnerships."
          breadcrumbPaths={breadcrumbPaths}
        />
        <section className="about-intro" ref={ref}>
          <div className="container mx-auto">
            <div className="lg:flex flex-row-reverse justify-center items-center">
              <div className="flex-1 about-text lg:px-30 text-[#fff] [&_p]:text-sm lg:[&_p]:text-base">
                <h3 className="text-2xl lg:text-3xl capitalize font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text my-5">
                  FOGM Limited
                </h3>
                <p className="text-wrap leading-6">
                  We are a leading financial intermediary with a significant
                  presence in Europe, MENA and South East Asia regions offering
                  online trading solutions. Our company is based on the central
                  concept of long-term relationship building.
                </p>
                <p className="text-wrap leading-6">
                  We offer a growing range of services with a range of
                  user-friendly platforms which are available in many languages
                  and are extremely user-friendly to our clients. Customers are
                  given access to a variety of global markets through these
                  platforms.
                </p>
                <p className="text-wrap leading-6">
                  We have IB Partnerships all over the globe and we work closely
                  with them to understand their specific commercial needs. We
                  are proud of our customer service.
                </p>
                <p className="text-wrap leading-6">
                  FOGM started out in Dubai Gold Exchange as the 1st
                  recognised gold market maker over 20 years ago. In 2013,
                  FOGM moved into CFDs hence opening a Mauritian Office which
                  is regulated by the FSC. With the opening of Mauritian Office,
                  Traders are able to benefit from higher leverage without the
                  ESMA limitations.
                </p>
                <p className="text-wrap leading-6">
                  Our senior management has extensive cfd industry experience
                  spanning over 25 years on aggregate, and this translates into
                  our transparent, reliable, and reputable service.
                </p>
              </div>
              <div className="flex-1 flex justify-center items-center">
                <div className="">
                  {!inView && (
                    <img src="/images/Stratergy.png" alt="stratergy" />
                  )}
                  {inView && (
                    <Lottie animationData={StratergyAnimation} loop={false} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* section 2 */}
        <section className="container mx-auto my-10">
          <div className=" space-y-4 lg:px-20 xl:px-30">
            <div className="w-full flex justify-around  items-center ">
              <div className="flex-1 ">
                <div className="w-full xl:w-2/3">
                  <div
                    className="h-[1.5px] w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #0F2567 0%, #92AEFF 24%, #4575FF 77%, #0F2567 100%)",
                    }}
                  ></div>
                  <h4 className="capitalize text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text my-5">
                    Our Strategy
                  </h4>
                  <p className="text-[#fff] text-sm lg:text-base text-wrap">
                    FOGM aims growth by provision of highest possible level
                    of Customer Service to Clientele by focusing resources on
                    Customer Satisfaction, building collaborative relationship
                    with other stakeholders and associates.
                  </p>
                </div>
              </div>
              <div className="hidden flex-1 md:flex items-center">
                <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0">
                  {/* <div className="w-60 lg:w-80 h-60 lg:h-80  rounded-sm shrink-0"> */}
                  <img src="/images/our_stratergy.png" alt="" />
                </div>
              </div>
            </div>

            <div className="flex  items-center w-full">
              <div className="hidden flex-1 md:flex items-center">
                <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0">
                  <img src="/images/our_vision.png" alt="" />
                </div>
              </div>
              <div className="flex-1 xl:flex flex-col justify-end items-center">
                <div className="w-full xl:w-2/3">
                  <div
                    className="h-[1.5px] w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #0F2567 0%, #92AEFF 24%, #4575FF 77%, #0F2567 100%)",
                    }}
                  ></div>
                  <h4 className="capitalize text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text my-5">
                    Our vision
                  </h4>
                  <p className="text-[#fff] text-sm lg:text-base text-wrap">
                    To be Financial Service Provider of choice. Our Vision is to
                    maintain our status as a Market Leader reknown for
                    exceptional Customer Centric Ideology by providing
                    excellence in client service, compliance, enviable
                    commitment to staff and a continuous endeavor on process
                    improvement.
                  </p>
                </div>
              </div>
            </div>

            <div className="w-full flex justify-stretch items-center">
              <div className="flex-1">
                <div className="w-full xl:w-2/3">
                  <div
                    className="h-[1.5px] w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #0F2567 0%, #92AEFF 24%, #4575FF 77%, #0F2567 100%)",
                    }}
                  ></div>
                  <h4 className="capitalize text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text my-5">
                    Our values
                  </h4>
                  <p className="text-[#fff] text-sm lg:text-base text-wrap">
                    We are passionate and determined in delivering a transparent
                    and authentic trading experience to our Clients as we
                    continue to drive and embrace change in a dynamic
                    environment. Prominent values at FOGM include Innovation,
                    Integrity, Team work, Respect for people and new ideas.
                  </p>
                </div>
              </div>
              <div className="hidden flex-1 md:flex items-center">
                <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0">
                  <img src="/images/our_value.png" alt="" />
                </div>
              </div>
            </div>
          </div>
          <Cta3Btn
            title="Get Started"
            button1="Open An Account"
            button2="Become A Partner"
            buttonLinks={["#", "/introducing-broker"]}
          />
        </section>

        <InstantAccount />
      </div>
    </>
  );
}

export default AboutFastone;

const Cta3Btn = ({
  title,
  description,
  button1,
  button2,
  buttonLinks,
  onclick,
}) => {
  const handleLinkClick = (event, isLogin = false) => {
    event.preventDefault();
    if (typeof onclick === "function" && !isLogin) {
      onclick();
      return;
    } else {
      handleRedirectNew(isLogin);
    }
  };
  return (
    <div className="!bg-[#1368A6]/20 flex justify-center text-center my-8 md:my-20  py-8 border border-[#4575FF] rounded-2xl">
      <div className="">
        <h2 className="text-xl leading-relaxed md:text-2xl lg:text-3xl text-white lg:leading-tight ">
          {title}
        </h2>
        <p>{description}</p>
        <div>
          <a
            href={buttonLinks[0]}
            onClick={(e) => handleLinkClick(e, true)}
            className="inline-block text-center font-medium  md:text-lg px-6 py-2 md:px-5  md:py-4 rounded-xl text-black hover:opacity-90 bg-white m-4"
          >
            {button1}
          </a>
          <Link to={buttonLinks[1]}>
            <div
              // onClick={(e) => handleLinkClick(e, false)}
              className="inline-block text-center font-medium  md:text-lg px-4 py-2 md:px-4 md:py-4 rounded-xl text-black hover:opacity-90 bg-white m-4"
            >
              {button2}
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};
