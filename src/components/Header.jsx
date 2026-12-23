import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo";
import Roll from "./Roll";
import Btn from "./Btn";
import { NAV, LOGIN_URL, REGISTER_URL } from "../data/site";
import { cx, eyebrow } from "../ui";

const navItem =
  "relative inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap px-3 text-[16px] font-medium leading-none text-[#eaf0ff] hover:text-white max-[1180px]:h-9 max-[1180px]:px-2 max-[1180px]:text-[15px]";

function NavLine({ long }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        "pointer-events-none absolute bottom-[5px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#9fb6ff] transition-[width] duration-300 ease-out",
        long ? "w-[calc(100%-16px)]" : "w-0"
      )}
    />
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const closeTimer = useRef(null);
  const { pathname, hash } = useLocation();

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

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1000px)");
    const closeOnDesktop = () => {
      if (mq.matches) setMobileOpen(false);
    };
    closeOnDesktop();
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  const isActive = (href) => {
    const path = href.split("#")[0] || "/";
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(path + "/");
  };

  const isSubActive = (href) => {
    const [path, fragment] = href.split("#");
    if (fragment) return pathname === (path || "/") && hash === `#${fragment}`;
    return isActive(href);
  };

  const isGroupActive = (item) => item.items?.some((sub) => isSubActive(sub.href));

  const activeGroup = NAV.find((item) => item.items && item.title === openMenu);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex flex-col items-center px-4"
      onMouseEnter={cancelClose}
      onMouseLeave={closeNavSoon}
    >
      <div className="pointer-events-auto flex w-full max-w-[1200px] items-center gap-4 rounded-full border border-white/10 bg-[rgba(10,20,40,0.55)] py-2.5 pr-2.5 pl-[22px] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-[22px] backdrop-saturate-[180%]">
        <Link to="/" className="flex shrink-0 items-center" aria-label="Fastone Markets home">
          <Logo alt="fogm" />
        </Link>

        <nav className="flex min-w-0 flex-1 items-center justify-center gap-1 self-stretch max-[999px]:hidden" aria-label="Main">
          {NAV.map((item) =>
            item.items ? (
              <button
                key={item.title}
                className={cx(
                  navItem,
                  (openMenu === item.title || isGroupActive(item)) && "text-white"
                )}
                type="button"
                aria-expanded={openMenu === item.title}
                aria-haspopup="true"
                onMouseEnter={() => openNav(item.title)}
                onClick={() => setOpenMenu(openMenu === item.title ? null : item.title)}
              >
                {item.title}
                <NavLine long={openMenu === item.title || isGroupActive(item)} />
              </button>
            ) : (
              <Link
                key={item.title}
                to={item.href}
                className={cx(navItem, isActive(item.href) && "text-white")}
              >
                {item.title}
                <NavLine long={isActive(item.href)} />
              </Link>
            )
          )}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-white/[0.16] bg-white/[0.06] px-[18px] py-[11px] text-[15px] font-semibold leading-[1.2] text-[#eaf0ff] backdrop-blur-[12px] transition hover:border-white/[0.22] hover:bg-white/[0.14] hover:text-white max-[1180px]:px-3.5 max-[1180px]:py-2.5 max-[1180px]:text-[14px] max-[999px]:hidden"
            href={LOGIN_URL}
            data-fx
            target="_blank"
            rel="noopener noreferrer"
          >
            <Roll>Log in</Roll>
          </a>
          <Btn href={REGISTER_URL} size="sm" roll className="shrink-0 max-[480px]:hidden">
            Open an Account
          </Btn>
          <button
            className="hidden h-[42px] w-[42px] place-items-center rounded-full bg-white/[0.07] text-[18px] text-[#eaf0ff] max-[999px]:grid"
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
        <div
          className="pointer-events-auto relative mt-2 grid w-full max-w-[1200px] grid-cols-[minmax(0,1fr)_280px] gap-[22px] rounded-[28px] border border-white/10 bg-[rgba(10,20,40,0.88)] p-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.3)] backdrop-blur-[26px] backdrop-saturate-[180%] before:absolute before:inset-x-0 before:-top-3.5 before:h-3.5 max-[999px]:hidden"
          role="menu"
          onMouseEnter={() => openNav(activeGroup.title)}
        >
          <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] content-start gap-2">
            {activeGroup.items.map((sub) => (
              <Link
                key={sub.href}
                to={sub.href}
                className={cx(
                  "block rounded-2xl px-4 py-3.5 text-[#eaf0ff] hover:bg-[rgba(23,71,230,0.12)]",
                  isActive(sub.href) && "bg-[rgba(23,71,230,0.12)]"
                )}
              >
                <b className="block text-[15px] font-semibold">{sub.title}</b>
                {sub.desc && <small className="mt-1 block text-[13px] leading-[1.45] text-[#a3b3d1]">{sub.desc}</small>}
              </Link>
            ))}
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-[20px] bg-[#132650] p-5 text-white">
            <div className={cx(eyebrow, "mb-0 text-[12px] text-[#9fb2d6]")}>Fastone Markets</div>
            <div className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em]">Markets move fast. So should you.</div>
            <Btn href={REGISTER_URL} variant="light" size="sm" roll>
              Open an account →
            </Btn>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="pointer-events-auto mt-2 max-h-[75vh] w-full max-w-[1200px] overflow-auto rounded-3xl bg-[rgba(10,20,40,0.96)] p-3 shadow-[0_24px_60px_rgba(0,0,0,0.3)] backdrop-blur-[26px] min-[1000px]:hidden">
          {NAV.map((item) =>
            item.items ? (
              <div className="px-3 py-2.5" key={item.title}>
                <div className="mb-1.5 text-[12px] uppercase tracking-[0.08em] text-[#a3b3d1]">{item.title}</div>
                <div className="flex flex-wrap gap-1.5">
                  {item.items.map((sub) => (
                    <Link
                      key={sub.href}
                      to={sub.href}
                      className="inline-flex items-center rounded-full bg-white/[0.06] px-[13px] py-[9px] text-[16px] font-bold leading-none text-[#eaf0ff]"
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="px-3 py-2.5" key={item.title}>
                <div className="flex flex-wrap gap-1.5">
                  <Link to={item.href} className="inline-flex items-center rounded-full bg-white/[0.06] px-[13px] py-[9px] text-[16px] font-bold leading-none text-[#eaf0ff]">
                    {item.title}
                  </Link>
                </div>
              </div>
            )
          )}
          <div className="flex gap-2 p-3">
            <Btn href={LOGIN_URL} variant="ghost" className="flex-1" fx={false}>
              Log in
            </Btn>
            <Btn href={REGISTER_URL} className="flex-1" fx={false}>
              Open an Account
            </Btn>
          </div>
        </div>
      )}
    </header>
  );
}
