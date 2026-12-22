import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Roll from "./Roll";
import { NAV, LOGIN_URL, REGISTER_URL } from "../data/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openNav = (title) => {
    cancelClose();
    setOpenMenu(title);
  };

  const closeNavSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenMenu(null), 240);
  };

  useEffect(() => {
    cancelClose();
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        cancelClose();
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href) => {
    const path = href.split("#")[0] || "/";
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(path + "/");
  };

  const activeGroup = NAV.find((item) => item.items && item.title === openMenu);

  return (
    <header className="hdr" onMouseEnter={cancelClose} onMouseLeave={closeNavSoon}>
      <div className="hdr-bar">
        <Link to="/" className="hdr-logo" aria-label="Fastone Markets home">
          <Logo alt="" />
        </Link>

        <nav className="hdr-nav" aria-label="Main">
          {NAV.map((item) =>
            item.items ? (
              <button
                key={item.title}
                className="hdr-btn"
                type="button"
                aria-expanded={openMenu === item.title}
                aria-haspopup="true"
                onMouseEnter={() => openNav(item.title)}
                onClick={() => setOpenMenu(openMenu === item.title ? null : item.title)}
              >
                {item.title}
                <span className="hdr-caret" aria-hidden="true">▾</span>
              </button>
            ) : (
              <Link
                key={item.title}
                to={item.href}
                className={`hdr-link ${isActive(item.href) ? "on" : ""}`}
              >
                {item.title}
              </Link>
            )
          )}
        </nav>

        <div className="hdr-cta">
          <a className="hdr-login" href={LOGIN_URL} data-fx target="_blank" rel="noopener noreferrer">
            <Roll>Log in</Roll>
          </a>
          <a className="btn btn--primary btn-sm" href={REGISTER_URL} data-fx target="_blank" rel="noopener noreferrer">
            <Roll>Open an Account</Roll>
          </a>
          <button
            className="hdr-burger"
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? "✕" : "≡"}
          </button>
        </div>
      </div>

      {activeGroup && (
        <div className="mega" role="menu" onMouseEnter={() => openNav(activeGroup.title)}>
          <div className="mega-items">
            {activeGroup.items.map((sub) => (
              <Link key={sub.href} to={sub.href} className={isActive(sub.href) ? "on" : ""}>
                <b>{sub.title}</b>
                {sub.desc && <small>{sub.desc}</small>}
              </Link>
            ))}
          </div>
          <div className="mega-side">
            <div className="eyebrow">Fastone Markets</div>
            <div className="t">Markets move fast. So should you.</div>
            <a className="btn btn--light btn-sm" href={REGISTER_URL} data-fx target="_blank" rel="noopener noreferrer">
              <Roll>Open an account →</Roll>
            </a>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mob">
          {NAV.map((item) =>
            item.items ? (
              <div className="mob-grp" key={item.title}>
                <div className="lbl">{item.title}</div>
                <div className="row">
                  {item.items.map((sub) => (
                    <Link key={sub.href} to={sub.href}>
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mob-grp" key={item.title}>
                <div className="row">
                  <Link to={item.href}>{item.title}</Link>
                </div>
              </div>
            )
          )}
          <div className="mob-cta">
            <a className="btn btn--ghost" href={LOGIN_URL} target="_blank" rel="noopener noreferrer">
              Log in
            </a>
            <a className="btn btn--primary" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
              Open an Account
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
