import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";

const jurisdictions = [
  {
    acronym: "SCA",
    location: "United Arab Emirates",
    license: "CAT-5 IB",
  },
  {
    acronym: "FSC",
    location: "Mauritius",
    license: "INVESTMENT DEALER",
  },
  {
    acronym: "FSA",
    location: "Saint Lucia",
    license: "INT'L BUSINESS",
  },
  {
    acronym: "SEGREGATED",
    location: "Tier-1 custodians",
    license: "CLIENT FUNDS",
  },
];

function HeroSection() {
  const handleOpenAccount = (e) => {
    e.preventDefault();
    handleRedirectNew(false);
  };

  return (
    <section className="relative flex flex-col justify-between w-full h-full min-h-[calc(95vh-5rem)] bg-[#0A0F2C] overflow-hidden">
      {/* Logo watermark — soft gradient fade into background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(165deg, rgba(69, 117, 255, 0.28) 0%, rgba(146, 174, 255, 0.14) 45%, rgba(10, 15, 44, 0.08) 85%, transparent 100%)",
          WebkitMaskImage: "url('/fastone-logo-text2.svg')",
          maskImage: "url('/fastone-logo-text2.svg')",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center 40%",
          maskPosition: "center 40%",
          WebkitMaskSize: "clamp(280px, 85vw, 1300px) auto",
          maskSize: "clamp(320px, 85vw, 2400px) auto",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, #0A0F2C 75%)",
        }}
      />

      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(146, 174, 255, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(146, 174, 255, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-12 sm:px-10 lg:px-16 xl:px-20 3xl:px-24 text-center">
        <p className="mb-5 text-[10px] sm:text-xs lg:text-sm xl:text-base 3xl:text-lg font-semibold tracking-[0.2em] uppercase bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
          Authorised across four jurisdictions
        </p>

        <h1 className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl 3xl:max-w-7xl font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[5rem] 3xl:text-[5.5rem] font-normal leading-[1.1] text-white">
          A broker built to be{" "}
          <em className="not-italic bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
            trusted
          </em>
          , not just traded with.
        </h1>

        <p className="mt-6 max-w-2xl xl:max-w-3xl 3xl:max-w-4xl text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl 3xl:text-[1.75rem] leading-relaxed text-gray-300">
          Every client is onboarded to the regulated FOGM entity for their
          region — with clear disclosure of who holds your funds and under which
          licence.
        </p>

        <div className="mt-8 xl:mt-10 3xl:mt-12 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 xl:gap-6">
          <Link to="#" onClick={handleOpenAccount}>
            <button className="text-sm sm:text-base lg:text-lg xl:text-xl 3xl:text-2xl whitespace-nowrap px-6 sm:px-8 xl:px-10 3xl:px-12 py-2.5 sm:py-3 xl:py-3.5 3xl:py-4 rounded-lg font-semibold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-white transition-all duration-300 hover:from-[#C6D5FF] hover:to-[#698FFF] hover:text-[#0A0F2C] cursor-pointer">
              Open an account
            </button>
          </Link>
          <Link to="/legal/regulatory-disclaimers">
            <button className="text-sm sm:text-base lg:text-lg xl:text-xl 3xl:text-2xl whitespace-nowrap border border-blue-600 px-6 sm:px-8 xl:px-10 3xl:px-12 py-2.5 sm:py-3 xl:py-3.5 3xl:py-4 rounded-lg font-semibold text-white transition-all duration-300 hover:bg-blue-900/30 cursor-pointer">
              Read our disclosures
            </button>
          </Link>
        </div>
      </div>

      {/* Jurisdiction strip */}
      <div className="relative z-20 w-full border-t border-white/10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {jurisdictions.map((item) => (
            <div
              key={item.acronym}
              className="flex flex-col items-center justify-center gap-1 px-4 py-6 sm:py-8 xl:py-10 3xl:py-12 text-center"
            >
              <span className="text-sm sm:text-base lg:text-lg xl:text-xl 3xl:text-2xl font-bold text-white tracking-wide">
                {item.acronym}
              </span>
              <span className="text-xs sm:text-sm lg:text-base xl:text-lg 3xl:text-xl text-gray-400">
                {item.location}
              </span>
              {/* <span className="mt-1 text-[10px] sm:text-xs lg:text-sm xl:text-base 3xl:text-lg font-semibold tracking-[0.15em] uppercase bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                {item.license}
              </span> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
