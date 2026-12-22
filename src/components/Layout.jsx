import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import RedirectModal from "./RedirectModal";
import CookieBanner from "./CookieBanner";

// Same scroll-reveal targets as the HTML reference: section headings, leads,
// grid children, FAQ items, and prose blocks. Whole `.prose` articles are not
// hidden — only their children — so long legal/education pages stay readable.
const REVEAL_SELECTORS = ".sec .h2, .sec .lead, .sec .grid > *, .sec .faq-i, .sec .prose > *";

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Jump to top on navigation. A hash (the margin calculator) scrolls to that
  // section after the new page has mounted.
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  // Scroll-reveal: fade/slide elements in as they enter the viewport,
  // staggering siblings inside the same parent.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll(REVEAL_SELECTORS));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      const idx = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(idx, 5) * 70}ms`;
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("reveal", "reveal--in"));
    };
  }, [pathname]);

  // Click ripple used on buttons in the reference site.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (e) => {
      const el = e.target.closest?.(".btn, [data-fx], .seg button");
      if (!el) return;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.overflow = "hidden";
      const r = el.getBoundingClientRect();
      const s = Math.max(r.width, r.height) * 2.2;
      const sp = document.createElement("span");
      sp.style.cssText = `position:absolute;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:currentColor;opacity:.12;transform:scale(0);pointer-events:none;transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .55s ease`;
      el.appendChild(sp);
      requestAnimationFrame(() => {
        sp.style.transform = "scale(1)";
        sp.style.opacity = "0";
      });
      setTimeout(() => sp.remove(), 600);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  // Cursor-tracking glow on cards (feeds --mx/--my used by card ::before layers).
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.(".feature-card, .bento__tile");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <PageTransition />
      <Header />
      {/* Keyed on pathname so each route mounts fresh and plays the page-enter
          transition — a different motion from the scroll-reveal, so arriving on
          a new page never reads as scrolling within the current one. */}
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <RedirectModal />
      <CookieBanner />
    </>
  );
}
