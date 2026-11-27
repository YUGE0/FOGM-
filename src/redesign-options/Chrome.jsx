import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LOGIN_URL, REGISTER_URL } from "../data/site";
import { useOption } from "./useOption";

const GROUPS = [
  {
    title: "Trading",
    links: [
      ["Accounts", "/trading/accounts"],
      ["Pricing", "/trading/pricing"],
      ["Deposits", "/trading/deposits-withdrawals"],
    ],
  },
  {
    title: "Markets",
    links: [
      ["Currencies", "/markets/currencies"],
      ["Metals", "/markets/metals"],
      ["Energy", "/markets/energy"],
      ["Indices", "/markets/indices"],
      ["Futures", "/markets/futures"],
    ],
  },
  {
    title: "Platforms",
    links: [
      ["MetaTrader 4", "/platforms/metatrader-4"],
      ["MetaTrader 5", "/platforms/metatrader-5"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/company/about"],
      ["Why FOGM", "/company/why-fastone"],
      ["Regulation", "/company/regulation"],
      ["Journey", "/company/journey"],
      ["Education", "/education"],
      ["Partners", "/partners"],
      ["Liquidity", "/liquidity"],
      ["FAQs", "/faqs"],
      ["Contact", "/contact"],
      ["Legal", "/legal"],
    ],
  },
];

function Mark() {
  return <img className="ro-logo" src="/images/19_FOGM_logo_gradient_transparent.svg" alt="FOGM" />;
}

export function Header() {
  const { option, to } = useOption();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={`ro-header ro-header--${option}`}>
      <div className="ro-header__bar">
        <Link to={to("/")} className="ro-brand" onClick={close}>
          <Mark />
        </Link>
        <nav className={`ro-nav ${open ? "is-open" : ""}`} aria-label="Primary">
          {GROUPS.map((group) => (
            <div className="ro-nav__group" key={group.title}>
              <span>{group.title}</span>
              <div className="ro-nav__menu">
                {group.links.map(([label, href]) => (
                  <NavLink key={href} to={to(href)} onClick={close}>
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
          <div className="ro-nav__actions">
            <a href={LOGIN_URL}>Log in</a>
            <a className="ro-btn ro-btn--solid" href={REGISTER_URL}>Get started</a>
          </div>
        </nav>
        <div className="ro-header__end">
          <a className="ro-header__login" href={LOGIN_URL}>Log in</a>
          <a className="ro-btn ro-btn--solid" href={REGISTER_URL}>Get started</a>
          <button className="ro-burger" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { to } = useOption();
  return (
    <footer className="ro-footer">
      <div className="ro-wrap ro-footer__grid">
        <div>
          <Mark />
          <p>FastOne Global Markets LLC introduces clients to regulated execution partners. We do not hold client funds or execute trades.</p>
        </div>
        <div>
          <h2>Trading</h2>
          <Link to={to("/trading/accounts")}>Accounts</Link>
          <Link to={to("/trading/pricing")}>Pricing</Link>
          <Link to={to("/trading/deposits-withdrawals")}>Deposits</Link>
          <Link to={to("/markets/currencies")}>Markets</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link to={to("/company/about")}>About</Link>
          <Link to={to("/company/regulation")}>Regulation</Link>
          <Link to={to("/partners")}>Partners</Link>
          <Link to={to("/education")}>Education</Link>
          <Link to={to("/faqs")}>FAQs</Link>
          <Link to={to("/contact")}>Contact</Link>
          <Link to={to("/legal")}>Legal</Link>
          <Link to={to("/complaints")}>Complaints</Link>
        </div>
        <div>
          <h2>This prototype</h2>
          <Link to="/options">All options</Link>
        </div>
      </div>
      <div className="ro-wrap ro-footer__base">
        <p>Leveraged trading carries a high level of risk and may not suit every investor.</p>
        <p>© {new Date().getFullYear()} FastOne Global Markets LLC</p>
      </div>
    </footer>
  );
}
