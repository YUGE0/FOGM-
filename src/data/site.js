export const LOGIN_URL = "https://app.fogm.com/";
export const REGISTER_URL = "https://app.fogm.com/ref/2NW2CQ4N";

export const NAV = [
  {
    title: "Trading",
    items: [
      { title: "Accounts", href: "/trading/accounts", desc: "Standard, Raw Spread and Zero Spread, side by side." },
      { title: "Pricing & Execution", href: "/trading/pricing", desc: "NDD execution, speed and fill statistics." },
      { title: "Deposits & Withdrawals", href: "/trading/deposits-withdrawals", desc: "Fund your account from $10." },
      { title: "Margin calculator", href: "/#calculator", desc: "Work out margin, spread and pip value." },
    ],
  },
  {
    title: "Markets",
    items: [
      { title: "Currencies", href: "/markets/currencies", desc: "Majors, minors and exotics, 24/5." },
      { title: "Metals", href: "/markets/metals", desc: "Gold, silver, platinum and palladium." },
      { title: "Energy", href: "/markets/energy", desc: "Brent, WTI and natural gas." },
      { title: "Indices", href: "/markets/indices", desc: "US, European and Asian benchmarks." },
      { title: "Futures", href: "/markets/futures", desc: "Metals, currencies, indices and energies." },
      { title: "Crypto", href: "/markets/crypto", desc: "Bitcoin, Ethereum and other major coins." },
    ],
  },
  {
    title: "Platforms",
    items: [
      { title: "MetaTrader 4", href: "/platforms/metatrader-4", desc: "The classic — lightweight and EA-friendly." },
      { title: "MetaTrader 5", href: "/platforms/metatrader-5", desc: "More timeframes, depth of market, calendar." },
    ],
  },
  {
    title: "Education",
    items: [
      { title: "Education Hub", href: "/education", desc: "All guides in one place." },
      { title: "Trading 101", href: "/education/trading-101", desc: "CFDs, markets, margin and leverage." },
      { title: "Your Risk Guide", href: "/education/risk-guide", desc: "The risks of trading and how to manage them." },
      { title: "Trading Strategies 101", href: "/education/trading-strategies-101", desc: "Day, swing, scalping, trend and position." },
      { title: "Trading Psychology", href: "/education/trading-psychology", desc: "Discipline under pressure." },
    ],
  },
  {
    title: "Company",
    items: [
      { title: "About Fastone", href: "/company/about", desc: "Who we are and what we do." },
      { title: "Why Choose Us", href: "/company/why-fastone", desc: "Instruments, spreads, execution, support." },
      { title: "Liquidity", href: "/liquidity", desc: "Institutional liquidity and direct pricing." },
      { title: "Partners", href: "/partners", desc: "Earn up to 75% as an Introducing Broker." },
      { title: "Legal & Documents", href: "/legal", desc: "Risk disclosure, data protection, restrictions." },
      { title: "Complaints", href: "/complaints", desc: "How to raise a complaint with us." },
    ],
  },
  { title: "FAQs", href: "/faqs" },
  { title: "Contact Us", href: "/contact" },
];

export const ACCOUNTS = [
  {
    id: "standard",
    name: "Standard",
    tagline: "Tight all-inclusive spreads and no commission.",
    deposit: "$10",
    depositLabel: "minimum deposit",
    leverage: "Up to 1:500",
    commission: "No commission",
    spread: "From 1.2",
    goldSpread: "From 30 cents",
    tradeSize: "0.01 lot",
    marginCall: "100%",
    stopout: "30%",
    platform: "MT4 / MT5",
    features: [
      "Leverage up to 1:500",
      "No commission",
      "Spreads from 1.2",
      "Gold spread from 30 cents",
      "Minimum trade size 0.01 lot",
      "Margin call 100% / stop-out 30%",
      "Platform: MT4 / MT5",
    ],
    featured: false,
  },
  {
    id: "raw-spread",
    name: "Raw Spread",
    tagline: "Raw pricing from 0.0 with a flat, capped commission.",
    deposit: "$100",
    depositLabel: "minimum deposit",
    leverage: "Up to 1:200",
    commission: "$3.5 per side",
    spread: "From 0",
    goldSpread: "From 5 cents",
    tradeSize: "0.01 lot",
    marginCall: "100%",
    stopout: "30%",
    platform: "MT4 / MT5",
    features: [
      "Leverage up to 1:200",
      "Commission $3.5 per side",
      "Spreads from 0",
      "Gold spread from 5 cents",
      "Minimum trade size 0.01 lot",
      "Margin call 100% / stop-out 30%",
      "Platform: MT4 / MT5",
    ],
    featured: true,
  },
  {
    id: "zero",
    name: "Zero Spread",
    tagline: "True 0.0 spreads, zero commission and negative balance protection.",
    deposit: "$1,000",
    depositLabel: "maximum deposit",
    leverage: "Up to 1:200",
    commission: "0",
    spread: "0",
    goldSpread: "0",
    tradeSize: "0.01 lot",
    marginCall: "100%",
    stopout: "30%",
    platform: "MT4 / MT5",
    features: [
      "Leverage up to 1:200",
      "Commission 0",
      "Spreads 0",
      "Gold spread 0",
      "Minimum trade size 0.01 lot",
      "Margin call 100% / stop-out 30%",
      "Platform: MT4 / MT5",
    ],
    featured: false,
  },
];

const SHARED_BENEFITS = [
  {
    strong: "Raw spreads from 0.0 pips",
    text: "Low commissions and no hidden charges.",
  },
  { strong: "Leverage up to 1:500", text: "On the Standard account." },
  {
    strong: "Fast execution, deep liquidity",
    text: "Orders routed straight to the market.",
  },
  { strong: "24/7 customer support", text: "Reach us by email or the contact form." },
];

export const MARKETS = {
  currencies: {
    name: "Currencies",
    title: "Trade CFDs on the world's largest financial market",
    intro: "Major, minor and exotic pairs with raw spreads and fast execution.",
    whyTitle: "Why trade currencies with us?",
    benefits: [
      {
        strong: "100+ currency pairs",
        text: "Majors like EURUSD, GBPUSD and USDJPY, plus minors and exotics.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Pairs", "100+"], ["Spreads from", "0.0 pips"], ["Hours", "24/5"]],
    instruments: ["EURUSD", "GBPUSD", "USDJPY", "AUDUSD", "USDCAD", "USDCHF", "NZDUSD", "EURGBP"],
  },
  metals: {
    name: "Metals",
    title: "Take advantage of volatility in gold, silver, platinum and palladium",
    intro:
      "Spot gold (XAUUSD, XAUEUR, XAUGBP), silver (XAGUSD and more), platinum and palladium as CFDs.",
    whyTitle: "Why trade precious metals with us?",
    benefits: [
      {
        strong: "Gold spreads from 5 cents",
        text: "On our Raw Spread account, among the tightest in the industry.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Instruments", "8"], ["Gold spread from", "5 cents"], ["Hours", "24/5"]],
    instruments: ["XAUUSD", "XAGUSD", "XAUEUR", "XAUGBP", "XPTUSD", "XPDUSD", "XCUUSD", "XALUSD"],
  },
  energy: {
    name: "Energy",
    title: "Trade CFDs on Brent, WTI and natural gas",
    intro: "CFDs on Brent crude, WTI crude and natural gas.",
    whyTitle: "Why trade energy with us?",
    benefits: [
      {
        strong: "Popular energy products",
        text: "Brent (UKOIL), WTI (USOIL) and natural gas (XNGUSD).",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Instruments", "3"], ["Products", "Brent · WTI · Gas"], ["Hours", "24/5"]],
    instruments: ["UKOIL", "USOIL", "XNGUSD"],
  },
  indices: {
    name: "Indices",
    title: "Trade indices covering the US, Eurozone and emerging markets",
    intro: "Whole stock markets in a single trade: the Dow Jones, NASDAQ, FTSE 100, NIKKEI 225 and more.",
    whyTitle: "Why trade indices with us?",
    benefits: [
      {
        strong: "Major global indices",
        text: "From the US, UK, Germany, Japan and China.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Indices", "6"], ["Regions", "US · UK · DE · JP"], ["Hours", "24/5"]],
    instruments: ["US30", "NAS100", "SPX500", "FTSE100", "GER40", "JPN225"],
  },
  futures: {
    name: "Futures",
    title: "Trade futures across metals, currencies, indices and energies",
    intro: "Futures across metals, currencies, indices and energies, from a single account.",
    whyTitle: "Why trade futures with us?",
    benefits: [
      {
        strong: "Four asset groups in one account",
        text: "Metals, currencies, indices and energies, all on the same platform.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Asset groups", "4"], ["Products", "Metals · FX · Indices · Energies"], ["Hours", "24/5"]],
    instruments: ["Gold", "Silver", "Crude", "Copper", "Nasdaq", "S&P", "Dow Jones", "Currencies"],
  },
  crypto: {
    name: "Crypto",
    title: "Trade crypto CFDs on Bitcoin, Ethereum and more",
    intro: "Take a view on the price of major coins without a wallet or an exchange account.",
    whyTitle: "Why trade crypto with us?",
    benefits: [
      {
        strong: "No wallet needed",
        text: "You trade the price as a CFD, so there are no keys or exchange accounts to manage.",
      },
      {
        strong: "Trade both directions",
        text: "Go long if you expect a coin to rise, or short if you expect it to fall.",
      },
      {
        strong: "One account for every market",
        text: "Crypto sits alongside currencies, metals, energy, indices and futures.",
      },
      {
        strong: "MT4 and MT5",
        text: "The same platforms and tools you use for every other market.",
      },
      {
        strong: "Know the risk",
        text: "Crypto prices can move sharply, and leverage magnifies both gains and losses.",
      },
    ],
    stats: [["Coins", "BTC · ETH · LTC"], ["Hours", "24/7"], ["Platforms", "MT4 · MT5"]],
    instruments: ["Bitcoin", "Ethereum", "Litecoin"],
  },
};

export const PLATFORMS = {
  "metatrader-4": {
    name: "MetaTrader 4",
    short: "MT4",
    image: "/images/mt4-image1.png",
    icon: "/images/mt4.svg",
    intro:
      "Free to download and used by traders at every level. Trade currency pairs and other instruments through CFDs.",
    downloadUrl:
      "https://download.mql5.com/cdn/web/fastone.global.financial/mt4/fastoneglobal4setup.exe",
    features: [
      {
        title: "Trading flexibility",
        text: "6 pending order types and 2 execution types: Instant and Market. Build strategies of any complexity.",
      },
      {
        title: "Analytical tools",
        text: "30 built-in indicators and 23 analytical objects, with trailing stops and signals.",
      },
      {
        title: "Automated trading",
        text: "Automate with Expert Advisors. Write your own in MQL4 or import an existing one.",
      },
      {
        title: "Security",
        text: "All traffic between server and platform is encrypted with 128-bit keys.",
      },
    ],
    markets: [
      { name: "Forex", text: "More than 100 currency pairs: majors, minors and exotics." },
      { name: "Metals", text: "Gold, silver, platinum and palladium in currency-pair form." },
      { name: "Energies", text: "Brent (UKOIL), WTI (USOIL) and natural gas (XNGUSD)." },
      { name: "Indices", text: "Dow Jones, NASDAQ, FTSE 100, NIKKEI 225 and more." },
      { name: "Stocks", text: "Stock CFDs across technology, consumer and other industries." },
      { name: "Crypto", text: "CFDs on Bitcoin, Ethereum, Litecoin and other popular pairs." },
    ],
  },
  "metatrader-5": {
    name: "MetaTrader 5",
    short: "MT5",
    image: "/images/mt5-image1.png",
    icon: "/images/mt5.svg",
    intro:
      "A multi-asset platform with more timeframes, more order types, an economic calendar and faster processing.",
    downloadUrl: "https://www.metatrader5.com/en/download",
    features: [
      {
        title: "Multi-asset platform",
        text: "Forex, metals, energies and indices from one account, with market depth and an economic calendar.",
      },
      {
        title: "Advanced charting",
        text: "21 timeframes, 38 indicators and 44 analytical objects.",
      },
      {
        title: "Algorithmic trading",
        text: "Faster back-testing, a multi-currency strategy tester and a large Expert Advisor marketplace.",
      },
      {
        title: "Anywhere access",
        text: "Desktop, web and mobile, always in sync.",
      },
    ],
    markets: [
      { name: "Forex", text: "More than 100 currency pairs: majors, minors and exotics." },
      { name: "Metals", text: "Gold, silver, platinum and palladium in currency-pair form." },
      { name: "Energies", text: "Brent (UKOIL), WTI (USOIL) and natural gas (XNGUSD)." },
      { name: "Indices", text: "Dow Jones, NASDAQ, FTSE 100, NIKKEI 225 and more." },
      { name: "Stocks", text: "Stock CFDs across technology, consumer and other industries." },
      { name: "Crypto", text: "CFDs on Bitcoin, Ethereum, Litecoin and other popular pairs." },
    ],
  },
};

export const FAQ_GROUPS = [
  {
    title: "General",
    items: [
      {
        q: "Who is Fastone Markets?",
        a: "This website is owned and operated by Fastone Markets Limited, an International Business Company. Its registration number and registered office are shown in the footer of every page.",
      },
      {
        q: "What can I trade?",
        a: "CFDs on currencies, metals, energy, indices, futures and crypto, on MetaTrader 4 and MetaTrader 5. See the Markets section for the instruments in each.",
      },
      {
        q: "Which countries do you not accept clients from?",
        a: "Fastone Markets Limited does not provide services to FATF blacklist countries, jurisdictions where it is restricted or prohibited from providing its services, or jurisdictions subject to comprehensive international sanctions. Eligibility is confirmed when you register. See Service availability on the Legal & Documents page.",
      },
    ],
  },
  {
    title: "Account opening & onboarding",
    items: [
      {
        q: "How do I open an account?",
        a: "Register with your full name, email and password, choose a Standard, Raw Spread or Zero Spread account, complete identity verification and fund your account. You can then log in to MT4 or MT5.",
      },
      {
        q: "How do I complete identity verification (KYC)?",
        a: "Upload a valid proof of identity (such as a passport or national ID) and a recent proof of address through the secure client portal. Your account is activated for trading once these are verified.",
      },
      {
        q: "Where do I place my trades?",
        a: "All trading takes place on MetaTrader 4 or MetaTrader 5, on desktop, web or mobile, using the login details issued for your trading account.",
      },
    ],
  },
  {
    title: "Deposits, withdrawals & client funds",
    items: [
      {
        q: "How do I deposit?",
        a: "Log in to the client portal and choose bank transfer (GBP, USD, EUR, MUR), Visa or Mastercard, Skrill or USDT. Deposits are credited instantly. See Deposits & Withdrawals.",
      },
      {
        q: "How do I request a withdrawal?",
        a: "Submit a withdrawal request through your client portal. Valid requests are typically processed within 10 minutes and paid to your registered bank account or original payment method. Funds are only paid to accounts held in your own name.",
      },
      {
        q: "How are my funds held?",
        a: "Customer funds are segregated from the company's own funds and maintained in a segregated client account. Because your transactions are off-exchange, please read section 7 (Collateral) of the Risk Disclosure Notice to understand how deposited funds are treated.",
      },
    ],
  },
  {
    title: "Fees, pricing & support",
    items: [
      {
        q: "What does it cost to trade?",
        a: "Standard: no commission, spreads from 1.2. Raw Spread: spreads from 0.0 with a $3.5 per side commission. Zero Spread: 0.0 spreads and zero commission. Overnight financing (swap) may apply to positions held overnight.",
      },
      {
        q: "What is the minimum deposit?",
        a: "Standard from $10 and Raw Spread from $100. The Zero Spread account has a $1,000 maximum deposit.",
      },
      {
        q: "How do I contact support?",
        a: "Email support@fogm.com or use the form on the Contact Us page. Support is available 24 hours a day, Monday to Friday.",
      },
    ],
  },
  {
    title: "Complaints & risk",
    items: [
      {
        q: "How do I make a complaint?",
        a: "Use the form on our Complaints page. We will respond to your complaint within 1 day.",
      },
      {
        q: "Financial risk warning",
        a: "Trading leveraged over-the-counter (OTC) products, including Contracts for Differences (CFDs) and rolling spot foreign exchange contracts, carries a high level of risk to your capital and may not be suitable for all investors. Leverage can work both to your advantage and disadvantage, and you may lose all of your invested capital. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite, and read our full Risk Disclosure Notice and Client Agreement. Do not invest money you cannot afford to lose.",
      },
    ],
  },
];

export const FAQ_DISCLOSURES = [];
