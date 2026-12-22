import { MARKETS, PLATFORMS } from "../data/site";
import { EDUCATION_ARTICLES } from "../data/education";
import { LEGAL_DOCS } from "../data/legal";

const STATIC = {
  "/": "Fastone Markets | Forex & CFD Trading on MT4 and MT5",
  "/trading/accounts": "Trading Accounts",
  "/trading/pricing": "Pricing & Execution",
  "/trading/deposits-withdrawals": "Deposits & Withdrawals",
  "/company/about": "About Fastone Markets",
  "/company/why-fastone": "Why Choose Fastone Markets",
  "/company/regulation": "Regulation",
  "/company/journey": "Our Journey",
  "/education": "Education Hub",
  "/legal": "Legal & Documents",
  "/complaints": "Complaints",
  "/contact": "Contact Us",
  "/liquidity": "Liquidity",
  "/partners": "Introducing Broker Programme",
  "/faqs": "FAQs",
};

// Document titles copied from the HTML reference. About and Why Fastone omit
// the brand suffix there, so those two stay unsuffixed here as well.
const DOCUMENT_TITLES = {
  "/": STATIC["/"],
  "/trading/accounts": "Trading Accounts | Fastone Markets",
  "/trading/pricing": "Pricing & Execution | Fastone Markets",
  "/trading/deposits-withdrawals": "Deposits & Withdrawals | Fastone Markets",
  "/company/about": "About Fastone Markets",
  "/company/why-fastone": "Why Choose Fastone Markets",
  "/education": "Education Hub | Fastone Markets",
  "/legal": "Legal & Documents | Fastone Markets",
  "/complaints": "Complaints | Fastone Markets",
  "/contact": "Contact Us | Fastone Markets",
  "/liquidity": "Liquidity | Fastone Markets",
  "/partners": "Introducing Broker Programme | Fastone Markets",
  "/faqs": "FAQs | Fastone Markets",
};

const SECTION = {
  trading: "Trading",
  markets: "Markets",
  platforms: "Platforms",
  education: "Education",
  legal: "Legal",
  company: "Company",
};

// Human-readable name for a route — used by the page transition curtain and
// to keep document.title in sync.
export function getPageTitle(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (STATIC[clean]) return STATIC[clean];

  const [, first, second] = clean.split("/");
  const lookup = {
    markets: MARKETS,
    platforms: PLATFORMS,
    education: EDUCATION_ARTICLES,
    legal: LEGAL_DOCS,
  }[first];

  if (lookup && second && lookup[second]) return lookup[second].name;

  return "Page";
}

export function getDocumentTitle(pathname) {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (DOCUMENT_TITLES[clean]) return DOCUMENT_TITLES[clean];
  const title = getPageTitle(pathname);
  if (clean === "/") return title;
  return `${title} | Fastone Markets`;
}

export function getPageSection(pathname) {
  const [, first] = pathname.split("/");
  return SECTION[first] || "";
}
