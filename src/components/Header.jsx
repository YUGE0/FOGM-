import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { NAV, LOGIN_URL, REGISTER_URL } from "../data/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Hide on scroll down, reveal on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 140 && y > lastY.current && !mobileOpen);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // A dropdown parent counts as active when any of its children match, so the
  // top-level menu always shows which section you're in.
  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const groupActive = (item) => item.items?.some((s) => isActive(s.href));

  return (
    <header
      className={`topbar ${scrolled || mobileOpen ? "topbar--solid" : ""} ${
        hidden ? "topbar--hidden" : ""
      }`}
    >
      <div className="topbar__inner">
        <Link to="/" className="topbar__logo" aria-label="FOGM home">
          <Logo />
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <nav className={`topbar__nav ${mobileOpen ? "topbar__nav--open" : ""}`}>
          {NAV.map((item) =>
            item.items ? (
              <div
                key={item.title}
                className={`topbar__item ${openMenu === item.title ? "topbar__item--open" : ""}`}
                onMouseEnter={() => window.matchMedia("(min-width: 1061px)").matches && setOpenMenu(item.title)}
                onMouseLeave={() => window.matchMedia("(min-width: 1061px)").matches && setOpenMenu(null)}
              >
                <button
                  className={`topbar__link ${groupActive(item) ? "topbar__link--active" : ""}`}
                  aria-current={groupActive(item) ? "true" : undefined}
                  onClick={() => setOpenMenu(openMenu === item.title ? null : item.title)}
                >
                  {item.title}
                  <span className="topbar__caret" />
                </button>
                <div className="topbar__dropdown">
                  {item.items.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      className={isActive(sub.href) ? "is-active" : ""}
                      aria-current={isActive(sub.href) ? "page" : undefined}
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div key={item.title} className="topbar__item">
                <Link
                  to={item.href}
                  className={`topbar__link ${isActive(item.href) ? "topbar__link--active" : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.title}
                </Link>
              </div>
            )
          )}
          <div className="topbar__actions-mobile">
            <a href={LOGIN_URL} className="btn btn--ghost">
              Log in
            </a>
            <a href={REGISTER_URL} className="btn btn--primary">
              Create Account
            </a>
          </div>
        </nav>

        <div className="topbar__actions">
          <a href={LOGIN_URL} className="btn btn--ghost">
            Log in
          </a>
          <a href={REGISTER_URL} className="btn btn--primary">
            Create Account
          </a>
        </div>
      </div>
    </header>
  );
}
