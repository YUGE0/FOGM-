import { Link } from "react-router-dom";
import Logo from "./Logo";
import { wrap } from "../ui";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/FastoneMarkets",
    path: "M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.7l.4-3.5H14z",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/Fastone_Markets",
    path: "M17.5 3h3.1l-6.8 7.7L21.8 21h-6.2l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.8L17.5 3zm-1.1 16.2h1.7L7 4.7H5.2l11.2 14.5z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fastone_global/",
    path: "M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.3 16 1.2C14.4 1.1 9.6 1.1 8 1.2 6.4 1.3 5 1.6 3.8 2.8S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4.2-8zm-2.4 10.6a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.4.4-5.7a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.3-.4 5.6z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/vibhs-financials-ltd-mauritius",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5z",
  },
];

const colTitle = "mb-3.5 text-[14px] font-semibold text-white";
const colList = "flex flex-col gap-2.5 text-[14px]";
const colLink = "text-[#b7c4de] hover:text-white";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030812] px-6 pt-[72px] pb-10 text-[#b7c4de]">
      <div className={wrap}>
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-8 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
          <div className="max-w-[380px] max-[980px]:col-span-full">
            <Logo />
            <p className="mt-4 text-[14px] leading-[1.6]">Fastone Markets Limited — trading on currencies, metals, energy, indices, futures and crypto through MetaTrader 4 and MetaTrader 5.</p>
            <a href="mailto:support@fogm.com">support@fogm.com</a>
            <div className="mt-5 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white/[0.06] text-[#b7c4de] hover:bg-[#1747e6] hover:text-white"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" className="fill-current">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={colTitle}>Trading</h4>
            <ul className={colList}>
              <li><Link to="/trading/accounts" className={colLink}>Accounts</Link></li>
              <li><Link to="/trading/pricing" className={colLink}>Pricing &amp; Execution</Link></li>
              <li><Link to="/trading/deposits-withdrawals" className={colLink}>Deposits &amp; Withdrawals</Link></li>
              <li><Link to="/platforms/metatrader-4" className={colLink}>MetaTrader 4</Link></li>
              <li><Link to="/platforms/metatrader-5" className={colLink}>MetaTrader 5</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={colTitle}>Markets</h4>
            <ul className={colList}>
              <li><Link to="/markets/currencies" className={colLink}>Currencies</Link></li>
              <li><Link to="/markets/metals" className={colLink}>Metals</Link></li>
              <li><Link to="/markets/energy" className={colLink}>Energy</Link></li>
              <li><Link to="/markets/indices" className={colLink}>Indices</Link></li>
              <li><Link to="/markets/futures" className={colLink}>Futures</Link></li>
              <li><Link to="/markets/crypto" className={colLink}>Crypto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={colTitle}>Company</h4>
            <ul className={colList}>
              <li><Link to="/company/about" className={colLink}>About Fastone</Link></li>
              <li className="flex flex-wrap items-center gap-2.5">
                <Link to="/liquidity" className={colLink}>Liquidity</Link>
                <span className="text-[#4a5a7e]" aria-hidden="true">·</span>
                <Link to="/partners" className={colLink}>Partners</Link>
              </li>
              <li><Link to="/education" className={colLink}>Education</Link></li>
              <li><Link to="/faqs" className={colLink}>FAQs</Link></li>
              <li><Link to="/contact" className={colLink}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className={colTitle}>Legal</h4>
            <ul className={colList}>
              <li><Link to="/legal" className={colLink}>Legal &amp; Documents</Link></li>
              <li><Link to="/legal/risk-warning" className={colLink}>Risk Disclosure Notice</Link></li>
              <li><Link to="/legal/data-protection" className={colLink}>Data Protection Policy</Link></li>
              <li><Link to="/legal#restricted" className={colLink}>Service Availability</Link></li>
              <li><Link to="/complaints" className={colLink}>Complaints</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 text-[13px] leading-[1.7]">
          <p>
            <b className="text-white">Legal &amp; Corporate Information:</b> Global market infrastructure is supported by FastOne Global Financial Markets Limited, a Mauritius entity regulated by the Financial Services Commission (FSC), Mauritius, under Investment Dealer Licence No. C113011860, which operates separately from Fastone Markets Limited in accordance with applicable laws and permissions. This website is owned and operated by Fastone Markets, an International Business Company incorporated in Saint Lucia under Registration Number 2024-00240, with its registered office at Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia.
          </p>
          <p>
            <b className="text-white">Risk Warning:</b> Trading leveraged over-the-counter (OTC) products, including Contracts for Differences (CFDs) and rolling spot foreign exchange contracts, carries a high level of risk to your capital and may not be suitable for all investors. Leverage can work both to your advantage and disadvantage, and you may lose all of your invested capital. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite, and read our full <Link to="/legal/risk-warning">Risk Disclosure Notice</Link> and Client Agreement. Do not invest money you cannot afford to lose.
          </p>
          <p>
            <b className="text-white">Disclaimer:</b> Information on this site is not directed at residents in any country or jurisdiction where such distribution or use would be contrary to local law or regulation. You are strongly advised to obtain independent financial, legal and tax advice before proceeding with any currency or spot metals trade. Nothing in this site should be read or construed as constituting advice on the part of FASTONE MARKETS LIMITED or any of its affiliates, directors, officers or employees.
          </p>
          <p className="text-[#8A9BBE]">© {new Date().getFullYear()} FASTONE MARKETS LIMITED. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
