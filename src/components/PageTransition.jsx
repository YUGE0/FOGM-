import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { getPageTitle, getPageSection, getDocumentTitle } from "../lib/pageTitle";

export default function PageTransition() {
  const { pathname } = useLocation();
  const [curtain, setCurtain] = useState(null);
  const [announced, setAnnounced] = useState("");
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
          <div className="page-curtain__inner relative flex flex-col items-center gap-3.5 px-6 text-center">
            <img className="page-curtain__mark h-auto w-[62px]" src="/images/fogm-mark.png" alt="" />
            {curtain.section && (
              <span className="page-curtain__section text-[0.72rem] font-bold uppercase tracking-[0.28em] text-[#7ea0ff]">
                {curtain.section}
              </span>
            )}
            <span className="page-curtain__label text-[clamp(1.6rem,4.5vw,2.6rem)] font-bold tracking-[-0.03em] text-[#eaf0ff]">
              {curtain.label}
            </span>
            <span className="page-curtain__bar mt-1.5 block h-0.5 w-[120px] overflow-hidden rounded-sm bg-white/[0.16]">
              <i className="block h-full w-full origin-left rounded-sm bg-[linear-gradient(90deg,#1747e6,#8a88ff)]" />
            </span>
          </div>
        </div>
      )}
      <p className="sr-only absolute -m-px h-px w-px overflow-hidden border-0 p-0 whitespace-nowrap [clip:rect(0,0,0,0)]" role="status" aria-live="polite">
        {announced && `${announced} page loaded`}
      </p>
    </>
  );
}
