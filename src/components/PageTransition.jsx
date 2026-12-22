import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { getPageTitle, getPageSection, getDocumentTitle } from "../lib/pageTitle";

/**
 * Full-screen curtain shown briefly on every route change, naming the page you
 * are arriving at. Client-side navigation is instant, so this is not a spinner
 * waiting on data — it is a deliberate transition that makes the jump legible
 * instead of abrupt.
 *
 * The whole sweep (hold, then wipe up) is one CSS animation and the element
 * unmounts on animationend, so nothing depends on a timer firing on schedule.
 */
export default function PageTransition() {
  const { pathname } = useLocation();
  const [curtain, setCurtain] = useState(null);
  const [announced, setAnnounced] = useState("");
  // Seeded with the first pathname, so the curtain never runs on initial load —
  // and unlike a boolean flag this is immune to StrictMode's double-invoke.
  const lastPath = useRef(pathname);

  useLayoutEffect(() => {
    const title = getPageTitle(pathname);
    document.title = getDocumentTitle(pathname);
    setAnnounced(title);

    if (pathname === lastPath.current) return;
    lastPath.current = pathname;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCurtain({ key: pathname, label: title, section: getPageSection(pathname) });
  }, [pathname]);

  // Safety net: if animationend never fires (animations disabled by the OS or
  // the tab, a paint-suppressed background tab), clear the curtain anyway so it
  // can never be left covering the page.
  useEffect(() => {
    if (!curtain) return;
    const t = setTimeout(() => setCurtain(null), 1600);
    return () => clearTimeout(t);
  }, [curtain]);

  return (
    <>
      {curtain && (
        <div
          key={curtain.key}
          className="page-curtain page-curtain--run"
          aria-hidden="true"
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) setCurtain(null);
          }}
        >
          <div className="page-curtain__inner">
            <img className="page-curtain__mark" src="/images/fogm-mark.png" alt="" />
            {curtain.section && <span className="page-curtain__section">{curtain.section}</span>}
            <span className="page-curtain__label">{curtain.label}</span>
            <span className="page-curtain__bar">
              <i />
            </span>
          </div>
        </div>
      )}
      {/* Screen readers get the same information without the visuals. */}
      <p className="sr-only" role="status" aria-live="polite">
        {announced && `${announced} page loaded`}
      </p>
    </>
  );
}
