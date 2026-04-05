import { Link } from "react-router-dom";
import Header from "../components/Header";
import TitleArea from "../components/TitleArea";

function Education() {
  const breadcrumbPaths = [
    { name: "Home", href: "/" },
    { name: "Education", href: "" },
  ];

  return (
    <div className="relative">
      <img
        src="/images/bg-shadow.png"
        alt=""
        className="absolute top-0 left-0 max-h-full w-full object-cover"
      />
      <div className="bg-[#030B20] text-white py-10">
        <div className="relative container mx-auto text-center mb-10">
          <Header mode={"light"} />
          <TitleArea
            title="Education Hub"
            description=""
            breadcrumbPaths={breadcrumbPaths}
          />
          <section className="contact-details mt-20">
            <div className="container">
              <h3 className="text-4xl">Trading for beginners</h3>
              <p className="max-w-5xl text-center mx-auto mt-5">
                For beginners, it’s crucial to understand the fundamentals of
                trading. Begin by familiarizing yourself with essential
                concepts, mastering risk management, exploring various markets,
                and gaining experience through a demo account to boost your
                confidence.
                <br />
                <br />
              </p>

              <img
                src="/images/tp/trading-101.jpg"
                alt="Trading 101"
                className="card-img-top w-[50vw] text-center mx-auto"
              />

              <section className="mx-auto my-10 text-left">
                <div className="space-y-4 xl:px-16">
                  <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-10">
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
                          Trading 101
                        </h4>
                        <p className="text-[#fff] text-sm lg:text-base text-wrap">
                          Get everything you need in one place with our
                          comprehensive beginner's guide to trading.
                        </p>
                        <div className="font-medium w-3/4 mt-2">
                          <Link
                            to="/education-hub/trading-101"
                            className="w-full"
                          >
                            <button className="gradient-button px-6 py-2 rounded-md w-full">
                              Read More
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 md:flex items-center">
                      {/* <div className="max-w-sm rounded-sm shrink-0 bg-black"> */}
                      <img
                        src="/images/tp/risk-management.jpg"
                        alt="Trading 101"
                        className="card-img-top w-3/4 xl:w-full"
                      />
                      {/* </div> */}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-center gap-10 w-full">
                    <div className="hidden flex-1 md:flex items-center">
                      {/* <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0"> */}
                      <img
                        src="/images/tp/risk-guide.png"
                        alt=""
                        className="w-3/4 xl:w-full"
                      />
                      {/* </div> */}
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
                          Your Risk Guide
                        </h4>
                        <p className="text-[#fff] text-sm lg:text-base text-wrap">
                          Learn to manage risks effectively and trade
                          confidently with our essential guide.
                        </p>
                        <div className="font-medium w-3/4 mt-2">
                          <Link
                            to="/education-hub/risk-guide"
                            className="w-full"
                          >
                            <button className="gradient-button px-6 py-2 rounded-md w-full">
                              Read More
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 md:hidden flex items-center">
                      {/* <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0"> */}
                      <img
                        src="/images/tp/risk-guide.png"
                        alt=""
                        className="w-3/4 xl:w-full"
                      />
                      {/* </div> */}
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </section>
          <section className="contact-details mt-10">
            <div className="container">
              <h3 className="text-4xl">Experienced Traders</h3>
              <p className="max-w-5xl text-center mx-auto mt-5">
                For seasoned traders, sharpening your expertise is essential.
                Emphasize technical analysis, perfect your trading strategies,
                strengthen your trading mindset, and stay updated with detailed
                market insights.
                <br />
                <br />
              </p>

              <img
                src="/images/tp/trading-psychology.jpg"
                alt="Trading 101"
                className="card-img-top w-[50vw] text-center mx-auto"
              />

              <section className="mx-auto my-10 text-left">
                <div className="space-y-4 xl:px-16">
                  <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-10">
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
                          Trading Strategies 101
                        </h4>
                        <p className="text-[#fff] text-sm lg:text-base text-wrap">
                          Learn expert trading techniques to build a solid
                          foundation for success.
                        </p>
                        <div className="font-medium w-3/4 mt-2">
                          <Link
                            to="/education-hub/trading-strategies-101/"
                            className="w-full"
                          >
                            <button className="gradient-button px-6 py-2 rounded-md w-full">
                              Read More
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 md:flex items-center">
                      {/* <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0"> */}
                      <img
                        src="/images/tp/trading-psychology-2.jpg"
                        alt="Trading 101"
                        className="card-img-top w-3/4 xl:w-full"
                      />
                      {/* </div> */}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-center gap-10 w-full">
                    <div className="hidden flex-1 md:flex items-center">
                      {/* <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0"> */}
                      <img
                        src="/images/tp/trading-psychology-3.png"
                        alt=""
                        className="w-3/4 xl:w-full"
                      />
                      {/* </div> */}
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
                          Trading Psychology
                        </h4>
                        <p className="text-[#fff] text-sm lg:text-base text-wrap">
                          Master the expert mental discipline needed to thrive
                          in high-pressure trading environments.
                        </p>
                        <div className="font-medium w-3/4 mt-2">
                          <Link
                            to="/education-hub/trading-psychology"
                            className="w-full"
                          >
                            <button className="gradient-button px-6 py-2 rounded-md w-full">
                              Read More
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-1 md:hidden items-center">
                      {/* <div className="max-w-sm lg:max-w-lg rounded-sm shrink-0"> */}
                      <img
                        src="/images/tp/trading-psychology-3.png"
                        alt=""
                        className="w-3/4 xl:w-full"
                      />
                      {/* </div> */}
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
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Education;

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
