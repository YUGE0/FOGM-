import { MARKETS, PLATFORMS } from "../data/site";
import { EDUCATION_ARTICLES } from "../data/education";
import { LEGAL_DOCS } from "../data/legal";

const STATIC = {
  "/": "Home",
  "/trading/accounts": "Accounts",
  "/trading/pricing": "Pricing & Execution",
  "/trading/deposits-withdrawals": "Deposits & Withdrawals",
  "/company/about": "About Fastone Markets",
  "/markets/crypto": "Crypto",
  "/company/why-fastone": "Why Choose Us",
  "/company/regulation": "Regulation",
  "/company/journey": "Our Journey",
  "/education": "Education Hub",
  "/legal": "Legal & Documents",
  "/legal/service-availability": "Service Availability",
  "/complaints": "Complaints",
  "/contact": "Contact Us",
  "/liquidity": "Liquidity",
  "/partners": "Partners",
  "/faqs": "FAQs",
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

export function getPageSection(pathname) {
  const [, first] = pathname.split("/");
  return SECTION[first] || "";
}
