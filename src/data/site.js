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
    tagline: "An excellent option for all types of traders, featuring tight all-inclusive spreads.",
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
    tagline:
      "Institutional raw pricing from 0.0, with a flat, capped commission and no hidden mark-up.",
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
    tagline: "True 0.0 spreads with zero commission, no hidden fees and negative balance protection.",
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
    text: "with minimal commissions and no hidden charges.",
  },
  { strong: "Leverage up to 1:500", text: "for enhanced trading potential." },
  {
    strong: "Fast execution and deep liquidity",
    text: "for optimal trading conditions.",
  },
  { strong: "24/7 customer support", text: "for your convenience." },
  {
    strong: "Internationally recognised and regulated broker",
    text: "ensuring security and reliability.",
  },
];

export const MARKETS = {
  currencies: {
    name: "Currencies",
    title: "Trade CFDs on the world's largest financial market",
    intro:
      "The currency market is the world's largest, most liquid financial market. Trade major, minor and exotic forex pairs with raw spreads and fast execution.",
    whyTitle: "Why trade Currencies with FOGM?",
    benefits: [
      {
        strong: "100+ currency pairs",
        text: "including majors like EURUSD, GBPUSD and USDJPY, plus minors and exotics.",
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
      "Trade CFDs on spot precious metals in currency-pair form — gold (XAUUSD, XAUEUR, XAUGBP), silver (XAGUSD and more), platinum and palladium.",
    whyTitle: "Why trade Precious Metals with FOGM?",
    benefits: [
      {
        strong: "Gold spreads from 5 cents",
        text: "on our Raw Spread account, among the tightest in the industry.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Instruments", "8"], ["Gold spread from", "5 cents"], ["Hours", "24/5"]],
    instruments: ["XAUUSD", "XAGUSD", "XAUEUR", "XAUGBP", "XPTUSD", "XPDUSD", "XCUUSD", "XALUSD"],
  },
  energy: {
    name: "Energy",
    title: "Trade CFDs on Brent, WTI and Natural Gas",
    intro:
      "Diversify your portfolio with CFDs on spot energy products such as Brent crude oil, WTI crude oil and natural gas with better-than-market conditions.",
    whyTitle: "Why trade Energy with FOGM?",
    benefits: [
      {
        strong: "Popular energy products",
        text: "including Brent (UKOIL), WTI (USOIL) and natural gas (XNGUSD).",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Instruments", "3"], ["Products", "Brent · WTI · Gas"], ["Hours", "24/5"]],
    instruments: ["UKOIL", "USOIL", "XNGUSD"],
  },
  indices: {
    name: "Indices",
    title: "Trade indices covering the US, Eurozone and emerging markets",
    intro:
      "Gain exposure to entire stock markets in a single trade. Trade CFDs on major global indices including the Dow Jones, NASDAQ, FTSE 100 and NIKKEI 225.",
    whyTitle: "Why trade Indices with FOGM?",
    benefits: [
      {
        strong: "Major global indices",
        text: "from the US, UK, Germany, Japan and China.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Indices", "6"], ["Regions", "US · UK · DE · JP"], ["Hours", "24/5"]],
    instruments: ["US30", "NAS100", "SPX500", "FTSE100", "GER40", "JPN225"],
  },
  futures: {
    name: "Futures",
    title: "Trade futures across metals, currencies, indices and energies",
    intro:
      "Take a view on where a market is heading with futures across four asset groups — metals, currencies, indices and energies — from a single account.",
    whyTitle: "Why trade Futures with FOGM?",
    benefits: [
      {
        strong: "Four asset groups in one account",
        text: "metals, currencies, indices and energies, all on the same platform.",
      },
      ...SHARED_BENEFITS,
    ],
    stats: [["Asset groups", "4"], ["Products", "Metals · FX · Indices · Energies"], ["Hours", "24/5"]],
    instruments: ["Gold", "Silver", "Crude", "Copper", "Nasdaq", "S&P", "Dow Jones", "Currencies"],
  },
};

export const PLATFORMS = {
  "metatrader-4": {
    name: "MetaTrader 4",
    short: "MT4",
    image: "/images/mt4-image1.png",
    icon: "/images/mt4.svg",
    intro:
      "A well-known trading platform among traders of all levels, MetaTrader 4 is integral to brokers and traders alike. Free to download, it lets you trade currency pairs and other instruments through CFDs.",
    downloadUrl:
      "https://download.mql5.com/cdn/web/fastone.global.financial/mt4/fastoneglobal4setup.exe",
    features: [
      {
        title: "Trading flexibility",
        text: "Trade CFDs with 6 types of pending orders and 2 execution types — Instant Execution and Market Execution. Build and implement trading strategies of any complexity.",
      },
      {
        title: "Analytical tools",
        text: "30 built-in technical indicators and 23 analytical objects help you respond to market movements, identify entry and exit points, and manage trades with trailing stops and signals.",
      },
      {
        title: "Automated trading",
        text: "Fully automate trading with Expert Advisors (EAs). Create your own EAs and scripts using MQL4, or import an existing Expert Advisor with ease.",
      },
      {
        title: "Security",
        text: "All communication between the server and the MT4 platform is encrypted using 128-bit keys, keeping your data and funds protected.",
      },
    ],
    markets: [
      { name: "Forex", text: "More than 100 currency pairs — majors, minors and exotics." },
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
      "MetaTrader 5 is a step up in trading function — a multi-asset platform with more timeframes, more order types, an economic calendar and faster processing, available on desktop, web and mobile.",
    downloadUrl: "https://www.metatrader5.com/en/download",
    features: [
      {
        title: "Multi-asset platform",
        text: "Trade forex, metals, energies, indices and more from a single account with market depth and a built-in economic calendar.",
      },
      {
        title: "Advanced charting",
        text: "21 timeframes, 38 technical indicators and 44 analytical objects give you a deeper view of the markets.",
      },
      {
        title: "Algorithmic trading",
        text: "MQL5 brings faster back-testing, a multi-currency strategy tester and a large marketplace of Expert Advisors.",
      },
      {
        title: "Anywhere access",
        text: "Native desktop, web terminal and mobile apps keep your trading in sync on every device.",
      },
    ],
    markets: [
      { name: "Forex", text: "Majors, minors and exotic currency pairs with raw spreads." },
      { name: "Metals", text: "Spot gold and silver, plus platinum and palladium CFDs." },
      { name: "Energies", text: "Brent, WTI and natural gas with deep liquidity." },
      { name: "Indices", text: "Major global indices across the US, Europe and Asia." },
      { name: "Stocks", text: "A broad selection of global stock CFDs." },
      { name: "Crypto", text: "CFDs on the most popular cryptocurrency pairs." },
    ],
  },
};

export const FAQ_GROUPS = [
  {
    title: "General & regulatory disclosures",
    items: [
      {
        q: "What is FastOne Global Markets LLC and what services do you provide?",
        a: "FastOne Global Markets LLC is a licensed Category 5 Financial Promotion and Introducing Broker regulated by the Capital Market Authority (CMA). We connect clients with top-tier, internationally regulated execution brokers and financial institutions. Our services include financial promotion, client introduction, platform walkthroughs, and arranging client onboarding with our partner executing brokers.",
      },
      {
        q: "Is FastOne Global Markets LLC a trading broker? Do you execute my trades?",
        a: "No. As a CMA Category 5 licensee, FastOne Global Markets LLC does not execute trades, manage investment portfolios, or hold client funds. All trading orders are executed directly by third-party regulated executing brokers with whom your trading account is established.",
      },
      {
        q: "How is FastOne Global Markets LLC regulated?",
        a: "FastOne Global Markets LLC is licensed and regulated by the UAE Capital Market Authority (CMA) under Category 5 (Promotion and Introducing). This license permits us to market financial products, introduce clients, and conduct promotional activities within approved regulatory guidelines.",
      },
    ],
  },
  {
    title: "Account opening & onboarding",
    items: [
      {
        q: "Who am I opening my trading account with?",
        a: "While you are introduced through FastOne Global Markets LLC, your legal account relationship, client agreement, and trading account are maintained directly with our Partner Executing Brokers. During the onboarding process, you will review and sign customer agreements directly with the executing broker.",
      },
      {
        q: "How do I complete identity verification and KYC?",
        a: "Onboarding follows a straightforward two-step process:",
        list: [
          "Register via FastOne Global Markets LLC’s referral link or portal.",
          "Submit your identification (Passport / Emirates ID) and proof of address directly to the partner executing broker's secure portal to satisfy their regulatory compliance checks.",
        ],
      },
      {
        q: "Can I trade directly on FastOne Global Markets LLC’s website or platform?",
        a: "No. All order placements and trading operations occur on secure trading platforms (such as MetaTrader 4/5) provided directly by the partner executing broker. FastOne Global Markets LLC provides support and guidance, but does not operate a trading platform.",
      },
    ],
  },
  {
    title: "Deposits, withdrawals & client funds",
    items: [
      {
        q: "Where do I deposit my trading funds?",
        a: "All client deposits must be made directly to the designated bank accounts or secure payment portals of the partner executing broker. FastOne Global Markets LLC will never request, receive, or accept client funds or cash on behalf of any executing broker.",
      },
      {
        q: "How are my funds safeguarded?",
        a: "Your funds are held directly by the partner executing broker in segregated client bank accounts with accredited banking institutions in accordance with their regulatory client money protection rules.",
      },
      {
        q: "How do I request a withdrawal?",
        a: "Withdrawals are submitted directly through your personal client portal with the executing broker. The executing broker processes the request and remits the funds to your registered bank account or original payment method. FastOne Global Markets LLC does not handle or process client funds or withdrawals.",
      },
    ],
  },
  {
    title: "Fees, pricing & support",
    items: [
      {
        q: "Are there additional charges for opening an account through FastOne Global Markets LLC?",
        a: "No. You receive the exact same pricing, spreads, and execution terms offered directly by the executing broker. Clients introduced by FastOne Global Markets LLC may also gain access to dedicated local support and educational resources at no additional cost.",
      },
      {
        q: "How is FastOne Global Markets LLC compensated?",
        a: "FastOne Global Markets LLC receives an introduction/referral fee or commission directly from the partner executing broker for facilitating client introductions. This fee is paid directly by the broker and does not alter your standard trading costs or spreads.",
      },
      {
        q: "What ongoing support will FastOne Global Markets LLC provide?",
        a: "FastOne Global Markets LLC serves as your primary point of contact for:",
        listType: "ul",
        list: [
          "Administrative onboarding and account setup guidance.",
          "Platform orientation and walkthroughs.",
          "Educational materials, webinars, and market insight resources.",
          "Coordinating queries with the executing broker’s customer support team.",
        ],
      },
    ],
  },
  {
    title: "Dispute resolution & customer support",
    items: [
      {
        q: "Who should I contact regarding order execution or trading queries?",
        a: "Because execution occurs on the partner broker’s infrastructure, order execution inquiries or trade discrepancies must be directed to the executing broker's support team. FastOne Global Markets LLC can assist you in contacting their support channels or logging a support ticket.",
      },
      {
        q: "How do I update my personal account information?",
        a: "Personal details (such as address, phone number, or banking details) must be updated directly within your executing broker’s client portal to satisfy strict Anti-Money Laundering (AML) and verification standards.",
      },
    ],
  },
];

export const FAQ_DISCLOSURES = [
  {
    title: "Licensing disclosure",
    text: "FastOne Global Markets LLC is licensed and regulated by the Capital Market Authority (CMA) under Category 5 for Financial Promotion and Introducing activities. FastOne Global Markets LLC operates strictly as an introducing firm and does not execute financial transactions, manage client portfolios, or hold client money or assets.",
  },
  {
    title: "Financial risk warning",
    text: "Leveraged trading in financial instruments carries a high level of risk and may not be suitable for all investors. You should ensure you fully understand the risks involved and seek independent financial advice if necessary prior to entering into any agreement with an executing broker.",
  },
];
