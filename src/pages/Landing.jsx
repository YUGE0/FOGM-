import { lazy, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FaRegCircle } from "react-icons/fa";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Header from "../components/Header";
const CryptoBubbles = lazy(() => import("./CryptoBubbles"));
import { Link } from "react-router-dom";
import { handleRedirectNew } from "../lib/redirectLocationHandler";
import Lottie from "lottie-react";
import LandingAnimation from "../assets/LandingAnimation.json";
import { useInView } from "react-intersection-observer";
import BitcoinAnimation from "../assets/BitcoinAnimation.json";
import BubbleLoader from "../components/animations/BubbleLoader";
import ZeroSpreadPopup from "../components/ZeroSpreadPopup";
import { BsLightningCharge } from "react-icons/bs";
const AccountTypeCards = lazy(() => import("./AccountTypeCards"));
import { supabase } from "../services/supabase";

const pricingGrid = [
  {
    title: "Trusted Trading Platforms",
    icon: <BsLightningCharge size={30} color="#4575FF" />,
    pricingimage: "/icons/trade1.png",
  },
  {
    title: "Trusted Regulations",
    icon: <BsLightningCharge size={30} />,
    pricingimage: "/icons/trust_logo.png",
  },
  {
    title:
      "No Dealing Desk (NDD) Execution, \nensuring transparency and fairness",
    icon: <BsLightningCharge size={30} />,
    pricingimage: "/icons/trade 3.png",
  },
  {
    title:
      "We utilize STP technologies, ensuring our \ncommitment to order execution integrity",
    icon: <BsLightningCharge size={30} />,
    pricingimage: "/icons/trade 4.png",
  },
];

const features = [
  {
    icon: "icons/Realtime-track.png",
    title: "Institutional Grade Liquidity",
    description:
      "Our execution systems are integrated with Banks & Exchanges to achieve the best market orders for you. ",
  },
  {
    icon: "/icons/high_return.png",
    title: "Instant Withdrawals",
    description: "Within Minutes to your wallet or bank account.",
  },

  {},
  {
    icon: "/icons/secure.png",
    title: "Secure Deposits",
    description: "Trade with a 35 year old heritage in the FX Industry.",
  },
  {
    icon: "/icons/intant-rewards.png",
    title: "Trusted Platforms",
    description: "MT4 & MT5.",
  },
  // {
  //   icon: "icons/Realtime-track.png",
  //   title: "Real-Time Tracking",
  //   description: "Keep track of earnings with live analytics.",
  // },

  // {
  //   icon: "icons/support.png",
  //   title: "24/5 Customer Support",
  //   description: "Our Team & Systems are online anytime you need them.",
  // },
  // {
  //   icon: "🌐",
  //   title: "Global Access",
  //   description: "Stake from anywhere, anytime.",
  // },
];

const faqs = [
  {
    question:
      "How is FOGM different from other brokers offering similar products?",
    answer:
      "FOGM is not built around promotions, bonuses, or volume-driven behavior. We are built around infrastructure, execution discipline, and regulatory clarity.\n\n Our focus is on providing stable market access across clearly defined jurisdictions, supported by transparent operational practices. We prioritize long-term relationships over short-term activity, and we deliberately avoid incentives that encourage excessive or irresponsible trading.",
  },
  {
    question: "Do you guarantee profits or protect clients from losses?",
    answer:
      "No. And any firm that does should be approached with caution.\n\n Trading in leveraged financial markets involves real risk, including the potential loss of capital. FOGM does not guarantee profits, returns, or trading outcomes.\n\n Our responsibility is to provide a professional trading environment—clear execution, transparent risk disclosure, and operational integrity. Performance outcomes remain the responsibility of the trader.\n\n This clarity is fundamental to how we operate.",
  },
  {
    question:
      "Where is FOGM regulated, and why does jurisdiction matter?",
    answer:
      "FOGM operates through licensed and regulated entities across multiple jurisdictions, each with clearly defined roles and responsibilities.\n\n Jurisdiction matters because it determines how a firm is supervised, how operations are structured, and which rules apply to client protection, marketing, and disclosures. We maintain strict separation between marketing and operational entities to ensure regulatory alignment and transparency.\n\n We believe clients deserve to know exactly who they are dealing with, and under which regulatory framework.",
  },
  {
    question:
      "Who is FOGM designed for—and who is it not for?",
    answer:
      "FOGM is designed for traders and partners who value discipline, transparency, and long-term participation in the markets.\n We are not designed for individuals seeking quick profits, high-pressure incentives, or promotional-driven trading experiences. Our environment may feel deliberately conservative compared to retail-focused platforms—and that is intentional.\nWe believe the right clients value clarity over excitement.",
  },
  {
    question:
      "Why does FOGM emphasize transparency and risk disclosure so heavily?",
    answer:
      "Because in financial markets, trust is not created by promises—it is created by clarity.\n Transparent risk disclosure protects clients, partners, and the institution itself. It ensures expectations are realistic, decisions are informed, and long-term relationships can exist without friction or misunderstanding.\n Our view is simple:\nIf something cannot be explained clearly, it should not be offered at all.\n\n For detailed FAQ’s on our Trading Policies, please click here",
  },
];

const FEATURED_MARKET_KEYS = new Set([
  "gold",
  "silver",
  "btcusd",
  "ethusd",
  "nasdaq",
  "gspc",
]);

const LEGACY_SYMBOL_IMAGE_MAP = {
  aapl: "Apple.png",
  abbv: "Advanced.png",
  adbe: "Adobe.png",
  amzn: "Amazon.png",
  amd: "Advanced.png",
  amex: "American.png",
  amgn: "Amgen.png",
  baba: "Alibaba.png",
  bac: "Bank.png",
  audusd: "AUDUSD.png",
  avgo: "Broadcom.png",
  ba: "Boeing.png",
  bkng: "Booking.png",
  blk: "BlackRock.png",
  bnbusd: "BNB.png",
  btcusd: "Bitcoin.png",
  cat: "Caterpillar.png",
  cadusd: "CADUSD.png",
  chf: "CHFUSD.png",
  cisco: "Cisco.png",
  c: "Citigroup.png",
  clf: "Crude.png",
  coin: "Coinbase.png",
  chfusd: "CHFUSD.png",
  cvx: "Chevron.png",
  dfmgi: "DFMGI.png",
  dji: "Dow.png",
  dogeusd: "Dogecoin.png",
  dow: "Dow.png",
  gas: "Natural.png",
  ge: "GE.png",
  goldm: "Goldman.png",
  goog: "Alphabet.png",
  googl: "Alphabet.png",
  gs: "Goldman.png",
  ethusd: "Ethereum.png",
  eurusd: "EURUSD.png",
  exxon: "Exxon.png",
  ftse: "FTSE.png",
  gbpusd: "GBPUSD.png",
  gspc500: "S&P.png",
  gold: "Gold.png",
  gspc: "S&P.png",
  hangseng: "HANG.png",
  hood: "Robinhood.png",
  ibm: "International.png",
  ifx: "INDIA.png",
  intc: "Intel.png",
  ixic: "Nasdaq.png",
  jpm: "JPMorgan.png",
  ko: "Coca-Cola.png",
  lmt: "Lockheed.png",
  ma: "Mastercard.png",
  mcd: "McDonald's.png",
  meta: "Meta.png",
  msft: "Microsoft.png",
  mstr: "Strategy.png",
  ms: "Morgan.png",
  nasdaq: "Nasdaq.png",
  ndq: "NASDAQ-100.png",
  ndx: "NASDAQ-100.png",
  nflx: "Netflix.png",
  nky: "Nikkei.png",
  nift: "NIFTY.png",
  nke: "NIKE.png",
  nvda: "NVIDIA.png",
  nzdusd: "NZDUSD.png",
  orcl: "Oracle.png",
  palantir: "Palantir.png",
  pepsi: "PepsiCo.png",
  pg: "Procter.png",
  pltr: "Palantir.png",
  pypl: "PayPal.png",
  qcom: "QUALCOMM.png",
  salm: "Salmonation.png",
  sbux: "Starbucks.png",
  shw: "Sherwin-Williams.png",
  silver: "Silver.png",
  slv: "Silver.png",
  spx: "S&P.png",
  spx500: "S&P.png",
  solusd: "Solana.png",
  sup: "Super.png",
  tsla: "Tesla.png",
  us100: "NASDAQ-100.png",
  us30: "Dow.png",
  usa500: "S&P.png",
  us500: "S&P.png",
  usoil: "Crude.png",
  uk100: "FTSE.png",
  usdcad: "USDCAD.png",
  usdinr: "USDINR.png",
  usdjpy: "USDJPY.png",
  vz: "Verizon.png",
  visa: "Visa.png",
  v: "Visa.png",
  wmt: "Walmart.png",
  xag: "Silver.png",
  sif: "Silver.png",
  xagusd: "Silver.png",
  xau: "Gold.png",
  xauusd: "Gold.png",
  gcf: "Gold.png",
  xrpusd: "XRP.png",
};

const FALLBACK_BUBBLE_IMAGE = "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
      <defs>
        <linearGradient id="bubbleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#4575FF" />
          <stop offset="100%" stop-color="#92AEFF" />
        </linearGradient>
      </defs>
      <rect width="96" height="96" rx="48" fill="#0A0F2C" />
      <circle cx="48" cy="48" r="42" fill="url(#bubbleGradient)" opacity="0.2" />
      <text
        x="48"
        y="54"
        text-anchor="middle"
        fill="#FFFFFF"
        font-size="24"
        font-family="Arial, sans-serif"
        font-weight="700"
      >
        M
      </text>
    </svg>
  `);

function toFiniteNumber(value) {
  const parsed = typeof value === "string" ? Number(value) : value;
  return Number.isFinite(parsed) ? parsed : null;
}

function getSymbolImageKey(symbol) {
  return String(symbol ?? "")
    .trim()
    .replace(/=x$/i, "")
    .replace(/[^a-zA-Z]/g, "")
    .toLowerCase();
}

function normalizeSymbolKey(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/^\^+/, "")
    .replace(/=x$/i, "")
    .replace(/-usd$/i, "usd")
    .replace(/[^a-z0-9]/g, "");
}

function buildSymbolPlaceholder(symbol) {
  const initials = (normalizeSymbolKey(symbol).slice(0, 4) || "M").toUpperCase();

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
        <defs>
          <linearGradient id="symbolGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#4575FF" />
            <stop offset="100%" stop-color="#92AEFF" />
          </linearGradient>
        </defs>
        <rect width="96" height="96" rx="48" fill="#0A0F2C" />
        <circle cx="48" cy="48" r="42" fill="url(#symbolGradient)" opacity="0.22" />
        <text
          x="48"
          y="54"
          text-anchor="middle"
          fill="#FFFFFF"
          font-size="22"
          font-family="Arial, sans-serif"
          font-weight="700"
        >
          ${initials}
        </text>
      </svg>
    `);
}

function resolveSymbolImage(symbol) {
  const normalizedSymbol = normalizeSymbolKey(symbol);
  const imageKey = getSymbolImageKey(symbol);

  if (!normalizedSymbol || !imageKey) {
    return {
      image: FALLBACK_BUBBLE_IMAGE,
      imageFallback: FALLBACK_BUBBLE_IMAGE,
      imageKey: "",
    };
  }

  const cleanedImageName = `${imageKey}.png`;
  const legacyImageName = LEGACY_SYMBOL_IMAGE_MAP[normalizedSymbol];

  return {
    image: legacyImageName
      ? `/images/symbols/${legacyImageName}`
      : `/images/symbols/${cleanedImageName}`,
    imageFallback: buildSymbolPlaceholder(symbol),
    imageKey: cleanedImageName,
  };
}

function normalizeChartHistory(item) {
  const normalizedChart = Array.isArray(item?.chart)
    ? item.chart
        .map((point) => {
          if (!point || typeof point !== "object") {
            return null;
          }

          const time = toFiniteNumber(point.time);
          const price = toFiniteNumber(
            point.price ?? point.value ?? point.close ?? point.y,
          );

          if (time === null || price === null) {
            return null;
          }

          return {
            time: Math.trunc(time),
            price,
          };
        })
        .filter(Boolean)
    : [];

  const legacyChart =
    normalizedChart.length > 0 ||
      !Array.isArray(item?.timestamps) ||
      !Array.isArray(item?.closes)
      ? []
      : item.timestamps
          .map((time, index) => {
            const normalizedTime = toFiniteNumber(time);
            const normalizedPrice = toFiniteNumber(item.closes[index]);

            if (normalizedTime === null || normalizedPrice === null) {
              return null;
            }

            return {
              time: Math.trunc(normalizedTime),
              price: normalizedPrice,
            };
          })
          .filter(Boolean);

  const chart = normalizedChart.length > 0 ? normalizedChart : legacyChart;
  const prices = chart.map((point) => point.price);

  return {
    chart,
    timestamps: chart.map((point) => point.time),
    closes: prices,
    dayLow: prices.length > 0 ? Math.min(...prices) : null,
    dayHigh: prices.length > 0 ? Math.max(...prices) : null,
  };
}

function mapMarketDataRows(rows, positionsMap, viewport) {
  if (!Array.isArray(rows)) {
    return [];
  }

  return rows
    .filter((item) => item && !item.error && toFiniteNumber(item.price) !== null)
    .map((item, index) => {
      const marketSymbol = item.symbol || item.id;
      const price = toFiniteNumber(item.price);

      if (!marketSymbol || price === null) {
        return null;
      }

      const priceChange = toFiniteNumber(item.price_change) ?? 0;
      const imageSource = resolveSymbolImage(marketSymbol);
      const bubbleId = item.id || marketSymbol || `market-${index}`;
      const existingPosition = positionsMap.get(bubbleId);
      const normalizedHistory = normalizeChartHistory(item);

      return {
        id: bubbleId,
        symbol: item.name,
        name: item.name,
        fullName: item.name,
        price,
        price_change: priceChange,
        image: imageSource.image,
        imageFallback: imageSource.imageFallback,
        imageKey: imageSource.imageKey,
        volume: toFiniteNumber(item.volume),
        chart: normalizedHistory.chart,
        timestamps: normalizedHistory.timestamps,
        closes: normalizedHistory.closes,
        dayLow: toFiniteNumber(item.dayLow) ?? normalizedHistory.dayLow,
        dayHigh: toFiniteNumber(item.dayHigh) ?? normalizedHistory.dayHigh,
        x: existingPosition?.x ?? Math.random() * viewport.width,
        y: existingPosition?.y ?? Math.random() * viewport.height,
        vx: existingPosition?.vx ?? 0,
        vy: existingPosition?.vy ?? 0,
        fx: null,
        fy: null,
      };
    })
    .filter(Boolean);
}

function Landing() {
  const [active, setActive] = useState(0);
  const headerRef = useRef(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isZeroSpreadPopup, setIsZeroSpreadPopup] = useState(false);
  const [timeRange] = useState("1w"); //24h
  const [data, setData] = useState([]);
  const positionsRef = useRef(new Map());

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    // check session storage
    const visited = sessionStorage.getItem("zeroSpreadVisited");
    if (!visited) {
      setIsZeroSpreadPopup(true);
    }
  }, []);

  useEffect(() => {
    let isActive = true;

    const fetchMarketData = async () => {
      try {
        const { data: marketRow, error } = await supabase
          .from("marketData")
          .select("data")
          .eq("id", 1)
          .single();

        if (error) throw error;

        const currentPositionsMap = new Map(positionsRef.current);
        const nextData = mapMarketDataRows(marketRow?.data, currentPositionsMap, {
          width: window.innerWidth,
          height: window.innerHeight,
        });

        if (!isActive) {
          return;
        }

        setData((previousData) => {
          const resolvedData = nextData.length > 0 ? nextData : previousData;
          const updatedPositionsMap = new Map();

          resolvedData.forEach((item) => {
            updatedPositionsMap.set(item.id, {
              x: item.x,
              y: item.y,
              vx: item.vx,
              vy: item.vy,
            });
          });

          positionsRef.current = updatedPositionsMap;
          return resolvedData;
        });
      } catch (error) {
        console.error("Error fetching market data:", error);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchMarketData();
    const interval = setInterval(fetchMarketData, 100000);

    return () => {
      isActive = false;
      clearInterval(interval);
    };
  }, []);

  const featuredMarkets = data
    .filter((item) => FEATURED_MARKET_KEYS.has(normalizeSymbolKey(item.symbol)))
    .filter(
      (item, index, items) =>
        index ===
        items.findIndex(
          (candidate) =>
            normalizeSymbolKey(candidate.symbol) === normalizeSymbolKey(item.symbol),
        ),
    );

  useLayoutEffect(() => {
    const updateDimensions = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    // Initial measurement
    updateDimensions();

    // Set up listeners
    window.addEventListener("resize", updateDimensions);
    const resizeObserver = new ResizeObserver(updateDimensions);
    if (headerRef.current) {
      resizeObserver.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateDimensions);
      resizeObserver.disconnect();
    };
  }, []);

  const handleLinkClick = (event, isLogin) => {
    event.preventDefault();
    handleRedirectNew(isLogin);
  };
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: false, // play once
    threshold: 0.5, // 50% of element should be visible
  });
  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: false, // play once
    threshold: 0.5, // 50% of element should be visible
  });

  const useParallax = (speed = 0.3) => {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
      let rafId;

      const handleScroll = () => {
        rafId = requestAnimationFrame(() => {
          setOffset(window.scrollY * speed);
        });
      };

      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
        cancelAnimationFrame(rafId);
      };
    }, [speed]);

    return offset;
  };

  const parallaxY = useParallax(0.4); // adjust speed here

  function openConvrsAIChat() {
    const aiButton = document.getElementById(
      "convrs-chat-channel-image-webchat",
    );

    if (aiButton) {
      aiButton.click();
      return;
    }

    // Fallback: open widget first
    const mainToggle = document.getElementById("convrs-chat-channel-control");

    mainToggle?.click();

    // Retry AI click after UI opens
    setTimeout(() => {
      document.getElementById("convrs-chat-channel-image-webchat")?.click();
    }, 200);
  }

  return (
    <div
      className="scrollbar-hidden"
      style={{
        scrollbarWidth: "none", // Firefox
        msOverflowStyle: "none", // IE / Edge
      }}
    >
      <style>
        {`
      ::-webkit-scrollbar {
        display: none;
      }
    `}
      </style>
      {isZeroSpreadPopup && (
        <ZeroSpreadPopup
          isOpen={isZeroSpreadPopup}
          onClose={setIsZeroSpreadPopup}
        />
      )}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="icon-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4575FF" />
            <stop offset="100%" stopColor="#92AEFF" />
          </linearGradient>
        </defs>
      </svg>

      <div className="max-h-screen bg-[#0A0F2C]">
        {/* <PriceTicker /> */}

        {/* Header */}
        <div ref={headerRef} className="">
          <Header />
        </div>

        <div
          className="relative pt-20 will-change-transform"
          style={{
            height: `calc(95vh - ${headerHeight}px)`,
            transform: `translateY(${parallaxY}px)`,
          }}
        >
          <h2 className="text-white text-center bg-[#0A0F2C] py-1">
            Trade on Infrastructure Built for Trust
          </h2>
          <CryptoBubbles
            key={`${windowSize.width}-${windowSize.height}-${headerHeight}`} // Force re-render on dimension changes
            height={windowSize.height - headerHeight - 162}
            width={windowSize.width}
            data={Array.isArray(data) ? data : []}
            timeRange={timeRange}
            positionsRef={positionsRef}
          />
          {loading && <BubbleLoader />}
          {!loading && data.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-blue-100/80 pointer-events-none">
              Live market data is temporarily unavailable. The page is still running
              safely and will refresh automatically.
            </div>
          )}
        </div>
      </div>

      {/* Section 1 */}
      <section
        ref={ref1}
        className="relative min-h-screen bg-no-repeat bg-cover bg-center text-white flex flex-col md:flex-row items-center py-5 pt-15 sm:pt-0"
        style={{ backgroundImage: "url('/images/bg-landing1.png')" }}
      >
        <div className="flex-1 mx-auto flex flex-col md:flex-row justify-center items-center gap-8 sm:gap-10 px-4 sm:px-0 sm:pl-6 lg:pl-10 header-text">
          {/* Left Content */}
          <div className="space-y-4 text-left pl-4">
            <p className="text-md sm:text-xl tracking-wide uppercase flex justify-start items-center gap-2">
              <FaRegCircle
                className="w-5 h-5 icon-4k"
                style={{ fill: "url(#icon-gradient)" }}
              />
              <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                Built for Longevity, Not Noise
              </span>
            </p>

            <p className="text-sm md:text-lg lg:text-xl font-bold leading-snug sm:leading-tight max-w-[550px] w-4k">
              FOGM is not built around promotions or trading
              hype. We are built around systems, controls, and accountability.
              Our focus is to provide stable market access across jurisdictions
              while maintaining clear operational and regulatory separation.
            </p>

            <div className="sm:flex sm:gap-3 pt-4 w-full sm:justify-start md:justify-normal gap-4k">
              <Link to="#" onClick={openConvrsAIChat}>
                <button className="text-sm sm:text-base whitespace-nowrap border border-blue-600 px-3 sm:px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-[#C6D5FF] hover:to-[#698FFF] hover:text-black hover:bg-clip-border cursor-pointer">
                  Speak to Our Team
                </button>
              </Link>
              <Link
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `${window.location.origin}/why-choose-us`;
                }}
              >
                <button className="text-sm mt-3.5 sm:mt-0 sm:ml-0 sm:text-base whitespace-nowrap border border-blue-600 px-3 sm:px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-[#C6D5FF] hover:to-[#698FFF] hover:text-black hover:bg-clip-border cursor-pointer">
                  Explore how we operate
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right-side Image Positioned Absolutely and Touching Right Edge */}
        <div className="h-full md:pt-0 pt-10 flex-1">
          {inView1 && <Lottie animationData={LandingAnimation} loop={false} />}
          {!inView1 && <img src="/images/home-page.png" alt="home-page" />}
        </div>
      </section>

      {/* Section 2 */}
      <section className="bg-[#030B20] text-white py-5 lg:py-12 px-4 lg:px-10">
        <div className="container mx-auto text-center mb-5 lg:mb-10">
          <div className="flex-1 header-text-s2 my-5 lg:my-10">
            <h1 className="mt-4 text-3xl lg:pt-6 pb-3 md:pt-0 md:pb-0 md:text-4xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#4575FF] to-[#92AEFF]">
              Experience FOGM
            </h1>

            <p className="text-gray-300 mt-2 lg:mt-4 text-sm md:text-lg lg:text-xl place-self-center max-w-[800px]">
              FOGM provides a comprehensive suite of tools and resources
              designed to empower traders of all levels. Our commitment to
              excellence is reflected in our extensive educational library,
              in-depth market analysis, and powerful trading tools.
            </p>
          </div>

          <div className="flex-1 header-text-s2">
            <h2 className="text-2xl md:text-3xl xl:text-4xl font-bold leading-snug text-white">
              Advantages with
              <span className=" bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                {" "}
                FOGM
              </span>
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2  gap-4 lg:gap-8 mt-10">
            {pricingGrid.map((item, index) => (
              <div
                key={index}
                className="border border-blue-400 gap-1 flex items-center rounded-md p-5 hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-between items-center gap-2 lg:pl-2">
                  {/* Vertical Line */}
                  <div
                    className="w-px self-stretch bg-gradient-to-b"
                    style={{
                      backgroundImage: `linear-gradient(to bottom, #000 0%, #92aeff 24%, #4575ff 77%, #000 98%)`,
                    }}
                  />

                  <img
                    src={item.pricingimage}
                    alt="pricingmodel"
                    className="lg:pl-2 w-12 h-12 object-contain self-center"
                  />
                  <h3 className="font-semibold text-sm lg:text-base mb-2 lg:pl-2 text-start whitespace-pre-line">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section
        ref={ref2}
        className=" bg-[#0A0F2C] text-white py-10 lg:py-32 px-10"
      >
        <div className="container mx-auto grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Image Block */}
          <div className="sm:flex hidden justify-center items-center w-full h-[300px] md:h-[300px] lg:col-span-1 lg:row-span-2">
            {!inView2 && (
              <img
                src="./images/bitcoin.png" // Update this path to the correct location of your image
                alt="Bitcoin"
                className="w-full h-full object-contain rounded-xl img-4k"
              />
            )}
            {inView2 && (
              <Lottie animationData={BitcoinAnimation} loop={false} />
            )}
          </div>

          {/* Text Content with Heading + Paragraph */}
          <div className="lg:col-span-2">
            <div className="flex flex-col lg:flex-row items-start gap-6">
              {/* Heading */}
              <div className="flex-1 header-text-s2">
                <h2 className="text-4xl md:text-4xl xl:text-5xl font-bold leading-snug text-white">
                  Why{" "}
                  <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                    Trade
                  </span>
                  <br />
                  with Us
                </h2>
              </div>

              {/* Vertical line for large screen only */}
              <div className="flex items-start gap-4 mt-4 sm:mt-0 header-text-s2">
                {/* Vertical Line */}
                <div
                  className="w-px self-stretch bg-gradient-to-b"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, #000 0%, #92aeff 24%, #4575ff 77%, #000 98%)`,
                  }}
                />

                {/* Paragraph */}
                <div className="flex-1">
                  <p className="text-gray-300 text-base md:text-sm lg:text-lg max-w-[500px]">
                    Execution with Integrity of trading with
                    <br className="br-4k hidden sm:block" /> FOGM—where
                    security, simplicity, and
                    <br className="br-4k hidden sm:block" /> high rewards come
                    together to help you
                    <br className="br-4k hidden sm:block" /> grow your crypto
                    effortlessly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Cards (5 items) */}
          {features.map((feature, index) => {
            if (index === 2) {
              return <div key={index} className="hidden lg:block" />; // empty block = blank slot
            }
            return (
              <div
                key={index}
                className="p-[2px] rounded-xl bg-gradient-to-br from-[#4575FF] to-[#92AEFF] header-text-s2 cursor-default"
              >
                <div className="rounded-xl p-4 bg-[#0A0F2C] hover:bg-blue-900/20 transition h-full">
                  <img
                    src={feature?.icon}
                    alt={feature?.title}
                    className="mb-2 h-10 w-10"
                  />
                  <h4 className="text-lg font-semibold">{feature.title}</h4>
                  <p className="text-sm text-gray-300">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4 */}
      <section
        className="bg-no-repeat bg-cover bg-center py-24 px-6 text-white"
        style={{ backgroundImage: "url('/images/bg-landing3.png')" }}
      >
        <div className="container mx-auto space-y-20">
          <AccountTypeCards />

          <div>
            <div className="text-center md:text-left mb-10 flex flex-col lg:flex-row justify-between items-start lg:items-center">
              <div className="header-text-s2">
                <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-snug">
                  TRADE YOUR FAVOURITE PAIRS <br />
                  {/* Stake Your Favorite <br /> */}
                  <span className="bg-gradient-to-r from-[#92AEFF] to-[#4575FF] text-transparent bg-clip-text">
                    {/* Crypto Currencies */}
                    Add Commodities, FX, Crypto & Futures CFD&apos;s
                  </span>
                </h2>
              </div>

              {/* Vertical line + Paragraph in flex row */}
              <div className="flex items-center gap-4">
                {/* Vertical line */}
                <div
                  className="w-px self-stretch bg-gradient-to-b line-h-4k"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, #000 0%, #92aeff 24%, #4575ff 77%, #000 98%)`,
                  }}
                />

                {/* Paragraph */}
                <p className="text-gray-400 max-w-md mt-4 md:mt-0 text-start text-base lg:text-xl para-4k">
                  Choose from a wide range of <br className="br-4k" /> pairs and
                  start trading today.
                </p>
              </div>
            </div>

            <div className="header-text-s2">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={false}
                pagination={{
                  clickable: true,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 2,
                  },
                  640: {
                    slidesPerView: 3,
                  },
                  1024: {
                    slidesPerView: 5,
                  },
                }}
              >
                {featuredMarkets.map((crypto, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="p-[2px] rounded-xl bg-gradient-to-r from-[#4575FF] to-[#92AEFF] h-full cursor-default">
                        <div className="rounded-[10px] p-6 flex flex-col items-center text-center space-y-4 bg-[#0b132e] transition h-full">
                          <img
                            src={crypto?.image}
                            alt={crypto?.name}
                            className="w-12 h-12"
                            onError={(event) => {
                              event.currentTarget.src =
                                crypto?.imageFallback || FALLBACK_BUBBLE_IMAGE;
                            }}
                          />
                          <h4 className="font-semibold min-h-[50px] flex items-center justify-center text-center !line-clamp-2 ">
                            {crypto?.name}
                          </h4>
                          <p className="text-2xl font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                            {crypto.price_change?.toFixed(2)}%
                          </p>
                          <p className="text-2xl font-bold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                            ${crypto.price}
                          </p>

                          <button
                            className="bg-gradient-to-r from-[#C6D5FF] to-[#698FFF] hover:opacity-90 hover:text-white text-black px-4 py-2 rounded-lg text-sm transition cursor-pointer"
                            onClick={(e) => {
                              handleLinkClick(e, false);
                            }}
                          >
                            Start Trading Now
                          </button>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* section 4 for regulations  */}
      <section className=" bg-[#030B20]">
        <FastOneRegulations />
      </section>

      {/* Section 5 */}
      <section
        className="lg:min-h-screen bg-no-repeat bg-cover bg-center text-white px-4 py-10 lg:py-20"
        style={{ backgroundImage: "url('/images/bg-landing5.png')" }}
      >
        <div className="container mx-auto">
          {/* FAQ container */}
          <div className="bg-[#111827] rounded-2xl p-10 hidden sm:flex flex-col lg:flex-row gap-6 mb-10 lg:mb-28">
            {/* Left side - FAQ intro */}
            <div className="flex-1 flex flex-col lg:justify-normal header-text-s2">
              <h2 className="text-4xl lg:text-5xl font-semibold leading-tight mb-4">
                Frequently Asked <br />
                <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                  Questions
                </span>
              </h2>

              {/* Vertical line + Paragraph */}
              <div className="flex items-center lg:items-start gap-4">
                <div
                  className="w-px self-stretch line-h-4k"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, #000 0%, #92aeff 24%, #4575ff 77%, #000 98%)`,
                  }}
                />
                <p className="text-[#fff] leading-relaxed text-sm lg:text-base">
                  Join thousands of satisfied users who are
                  <br /> growing their portfolios with FOGM.
                </p>
              </div>
            </div>

            {/* Right side - Accordion */}
            <div className="flex-1 space-y-4">
              {faqs.map((item, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-r from-[#4575FF] to-[#92AEFF] p-[1px] rounded-md transition-all duration-300`}
                >
                  <div
                    className="rounded-md px-6 py-4 transition-all duration-300 cursor-pointer bg-[#1f2937] header-text-s5"
                    onClick={() => setActive(index === active ? null : index)}
                  >
                    <div className="flex justify-between items-center">
                      <h4 className="text-white text-sm lg:text-base font-medium">
                        {item.question}
                      </h4>
                      {active === index ? (
                        <TiArrowSortedUp className="text-white" size={20} />
                      ) : (
                        <TiArrowSortedDown className="text-white" size={20} />
                      )}
                    </div>
                    {active === index && (
                      <p className="mt-3 text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                        {item.answer
                          .split("click here")
                          .map((part, index, arr) => (
                            <span key={index}>
                              {part}
                              {index < arr.length - 1 && (
                                <a
                                  href={`${window.location.origin}/faqs`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#92AEFF] underline hover:text-[#4575FF] transition"
                                >
                                  click here
                                </a>
                              )}
                            </span>
                          ))}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center lg:mb-28 header-text-s2">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to{" "}
              <span className="bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text">
                Start Earning?
              </span>
            </h2>
            <p className="text-gray-300 mt-4 mb-8">
              Join thousands of users growing their trading accounts with
              FOGM.  
            </p>
            <div className="flex justify-center gap-4 text-xs sm:text-base">
              <Link to="#" onClick={(e) => handleLinkClick(e, true)}>
                <button className="text-sm sm:text-base whitespace-nowrap border border-blue-600 px-3 sm:px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-[#C6D5FF] hover:to-[#698FFF] hover:text-black hover:bg-clip-border cursor-pointer">
                  Get Started Now
                </button>
              </Link>

              <Link to="/contact">
                <button className="text-sm sm:text-base whitespace-nowrap border border-blue-600 px-3 sm:px-6 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#4575FF] to-[#92AEFF] text-transparent bg-clip-text transition-all duration-300 hover:bg-gradient-to-r hover:from-[#C6D5FF] hover:to-[#698FFF] hover:text-black hover:bg-clip-border cursor-pointer">
                  Contact Support
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;

function FastOneRegulations() {
  const regulations = [
    {
      title:
        "Securities and Commodities Authority License Dubai, United Arab Emirates (SCA)",
      icon: "/images/SCA.png",
    },
    {
      title: "Financial Services Commission Mauritius",
      icon: "/images/fscmauritius.png",
    },
    {
      title: "Financial Services Regulatory Authority Saint Lucia",
      icon: "/images/FSR.png",
    },
  ];

  return (
    <section className="container mx-auto w-full bg-[#030B20] text-[#D1D1D1] py-16 flex flex-col items-center">
      {/* Title */}
      <h2 className="text-center my-4 text-3xl lg:pt-6 pb-3 md:pt-0 md:pb-0 md:text-4xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#4575FF] to-[#92AEFF]">
        FOGM Regulations
      </h2>

      {/* Subtitle */}
      <p className="text-center text-sm  md:text-base lg:text-xl text-gray-300 max-w-xl mb-12">
        FOGM operates through licensed and regulated entities
        across multiple jurisdictions.
      </p>

      {/* Cards */}
      <div className="w-full flex flex-col gap-4 ">
        {regulations.map((item, i) => (
          <div
            key={i}
            className=" w-full flex items-center gap-3 border border-blue-500 rounded-lg p-4 hover:bg-blue-900/50 transition "
          >
            <img
              src={item.icon}
              alt="icon"
              className="w-8 h-8 object-contain"
            />
            <p className="text-sm md:text-base font-medium">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Bottom Text */}
      <div className="w-full border border-blue-500 rounded-lg p-6  mt-10 text-sm md:text-base leading-relaxed space-y-2">
        <p>
          <span className="font-semibold">Professional Traders</span>{" "}
          Individuals who understand market risk and seek stable,
          execution-focused trading environments.
        </p>
        <p>
          <span className="font-semibold">Introducing Brokers & Educators</span>{" "}
          Partners looking for long-term alignment, transparent revenue
          structures, and brand safety.
        </p>
        <p>
          <span className="font-semibold">Institutions & Prop Structures</span>{" "}
          Custom solutions designed for scale, compliance, and operational
          clarity.
        </p>
      </div>
    </section>
  );
}
