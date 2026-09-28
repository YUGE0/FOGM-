import { Link } from "react-router-dom";
import Logo from "./Logo";
import { REGISTER_URL } from "../data/site";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/FastoneMarkets",
    path: "M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/Fastone_Markets",
    path: "M22.23 5.924c-.736.326-1.527.547-2.357.646.847-.508 1.498-1.312 1.804-2.27-.793.47-1.671.812-2.606.996C18.324 4.498 17.257 4 16.077 4c-2.266 0-4.103 1.837-4.103 4.103 0 .322.036.635.106.935C8.67 8.867 5.647 7.234 3.623 4.751c-.353.606-.556 1.311-.556 2.063 0 1.424.724 2.679 1.825 3.415-.673-.021-1.305-.206-1.859-.513v.052c0 1.988 1.414 3.647 3.292 4.023-.344.094-.707.144-1.081.144-.264 0-.521-.026-.772-.074.522 1.63 2.038 2.816 3.833 2.85-1.404 1.1-3.174 1.756-5.096 1.756-.331 0-.658-.019-.979-.057 1.816 1.164 3.973 1.843 6.29 1.843 7.547 0 11.675-6.252 11.675-11.675 0-.178-.004-.355-.012-.531.802-.578 1.497-1.301 2.047-2.124z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fastone_global/",
    path: "M12 4.622c2.403 0 2.688.009 3.637.052.877.04 1.354.187 1.671.31.42.163.72.358 1.035.673.315.315.51.615.673 1.035.123.317.27.794.31 1.671.043.949.052 1.234.052 3.637s-.009 2.688-.052 3.637c-.04.877-.187 1.354-.31 1.671-.163.42-.358.72-.673 1.035-.315.315-.615.51-1.035.673-.317.123-.794.27-1.671.31-.949.043-1.233.052-3.637.052s-2.688-.009-3.637-.052c-.877-.04-1.354-.187-1.671-.31-.42-.163-.72-.358-1.035-.673-.315-.315-.51-.615-.673-1.035-.123-.317-.27-.794-.31-1.671C4.631 14.688 4.622 14.403 4.622 12s.009-2.688.052-3.637c.04-.877.187-1.354.31-1.671.163-.42.358-.72.673-1.035.315-.315.615-.51 1.035-.673.317-.123.794-.27 1.671-.31.949-.043 1.234-.052 3.637-.052M12 3C9.556 3 9.249 3.01 8.289 3.054c-.958.044-1.612.196-2.184.418-.592.23-1.094.538-1.594 1.039-.5.5-.808 1.002-1.038 1.594-.222.572-.375 1.226-.418 2.184C3.01 9.249 3 9.556 3 12c0 2.444.01 2.751.054 3.711.044.958.196 1.612.418 2.185.23.592.538 1.094 1.038 1.594.5.5 1.002.808 1.594 1.038.572.222 1.227.375 2.185.418C9.249 20.99 9.556 21 12 21s2.751-.01 3.711-.054c.958-.044 1.612-.196 2.185-.418.592-.23 1.094-.538 1.594-1.038.5-.5.808-1.002 1.038-1.594.222-.572.375-1.227.418-2.185C20.99 14.751 21 14.444 21 12s-.01-2.751-.054-3.711c-.044-.958-.196-1.612-.418-2.185-.23-.592-.538-1.094-1.038-1.594-.5-.5-1.002-.808-1.594-1.038-.572-.222-1.227-.375-2.185-.418C14.751 3.01 14.444 3 12 3zm0 4.378c-2.552 0-4.622 2.069-4.622 4.622S9.448 16.622 12 16.622s4.622-2.069 4.622-4.622S14.552 7.378 12 7.378zM12 15c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3zm4.804-8.884c-.596 0-1.08.484-1.08 1.08s.484 1.08 1.08 1.08c.596 0 1.08-.484 1.08-1.08s-.483-1.08-1.08-1.08z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/vibhs-financials-ltd-mauritius",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <h2>Markets move fast. So should you.</h2>
            <p>Open a live account in minutes — or practice first with a free demo.</p>
          </div>
          <a href={REGISTER_URL} className="btn btn--primary">
            Start Trading
          </a>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo />
            <p>
              FastOne Global Markets LLC (FOGM) — a UAE CMA-licensed promoting and introducing
              entity for regulated trading on currencies, metals, energy, indices and futures.
            </p>
            <div className="site-footer__social">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer__col">
            <h3>Trading</h3>
            <ul>
              <li><Link to="/trading/accounts">Accounts</Link></li>
              <li><Link to="/trading/pricing">Pricing &amp; Execution</Link></li>
              <li><Link to="/trading/deposits-withdrawals">Deposits &amp; Withdrawals</Link></li>
              <li><Link to="/platforms/metatrader-4">MetaTrader 4</Link></li>
              <li><Link to="/platforms/metatrader-5">MetaTrader 5</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Markets</h3>
            <ul>
              <li><Link to="/markets/currencies">Currencies</Link></li>
              <li><Link to="/markets/metals">Metals</Link></li>
              <li><Link to="/markets/energy">Energy</Link></li>
              <li><Link to="/markets/indices">Indices</Link></li>
              <li><Link to="/markets/futures">Futures</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Company</h3>
            <ul>
              <li><Link to="/company/about">About FOGM</Link></li>
              <li><Link to="/company/journey">Our Journey</Link></li>
              <li><Link to="/company/why-fastone">Why Choose Us</Link></li>
              <li><Link to="/company/regulation">Regulation</Link></li>
              <li><Link to="/partners">Partners</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3>Support</h3>
            <ul>
              <li><Link to="/education">Education Hub</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/legal">Legal &amp; Documents</Link></li>
              <li><Link to="/legal/data-protection">Data Protection</Link></li>
              <li><Link to="/complaints">Complaints</Link></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__legal">
          <p>
            FastOne Global Markets LLC (FOGM) is licensed and regulated by the UAE Capital Market
            Authority (“CMA”), formerly the Securities and Commodities Authority (“SCA”), Licence
            No. 20200000326.
          </p>
          <p>
            FOGM acts solely as a promoting and introducing entity. Under separate Promotion and
            Introduction Agreements, FOGM introduces eligible clients to FastOne Global Financial
            Markets Limited, regulated by the Financial Services Commission of Mauritius – License
            C113011860, and <strong>FastOne Markets Limited</strong>, incorporated in Saint Lucia –
            License 2024-00240.
          </p>
          <p>
            FOGM does not execute trades, operate trading accounts, provide brokerage services, or
            receive, hold or control client funds. Client onboarding, KYC and AML verification,
            account opening, trade execution, deposits, withdrawals and custody of client funds are
            handled exclusively by the entity with which the client opens an account, subject to its
            own terms, policies and applicable laws.
          </p>
          <p>
            <strong>Risk Warning:</strong> Trading forex, CFDs and other leveraged products involves
            a high level of risk and may result in the loss of all invested capital. These products
            may not be suitable for all investors.
          </p>
        </div>

        <div className="site-footer__policies">
          <div className="site-footer__policy-row">
            <span className="site-footer__policy-label">Legal</span>
            <nav>
              <Link to="/legal/terms-and-conditions">Terms and Conditions</Link>
              <Link to="/legal/risk-warning">Risk Disclosure</Link>
              <Link to="/legal/security-statement-and-privacy-policy">Privacy Policy</Link>
              <Link to="/complaints">Complaints Procedure</Link>
              <Link to="/legal/kyc-aml">AML &amp; KYC Policy</Link>
            </nav>
          </div>
          <div className="site-footer__policy-row">
            <span className="site-footer__policy-label">Entity Disclosures</span>
            <nav>
              <Link to="/legal/mauritius-disclosure">Mauritius Legal Disclosure</Link>
              <Link to="/legal/saint-lucia-disclosure">Saint Lucia Legal Disclosure</Link>
            </nav>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} FastOne Global Markets LLC. All rights reserved.</p>
          <nav>
            <Link to="/faqs">FAQs</Link>
            <Link to="/legal">Legal</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          FOGM
        </div>
      </div>
    </footer>
  );
}
