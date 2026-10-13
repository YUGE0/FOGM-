import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import PageTransition from "./PageTransition";
import RedirectModal from "./RedirectModal";

// Selectors that get a scroll-reveal animation on every page.
const REVEAL_SELECTORS = [
  ".section-head",
  ".stats",
  ".bento__tile",
  ".mtabs",
  ".step-flow__step",
  ".article-row",
  ".feature-card",
  ".account-card",
  ".step-card",
  ".platform-card",
  ".contact-card",
  ".timeline__item",
  ".split > *",
  ".compare-wrap",
  ".faq-group",
  ".prose",
  ".section-footnote",
  ".cta-full .container",
].join(", ");

export default function Layout() {
  const { pathname } = useLocation();

  // Jump to top INSTANTLY on navigation. `html { scroll-behavior: smooth }` is
  // set for in-page anchors, and it would otherwise animate this reset — making
  // a route change look identical to a same-page "scroll to top" link.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      const siblings = Array.from(el.parentElement.children).filter((c) =>
        c.matches(REVEAL_SELECTORS)
      );
      el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 6) * 0.07}s`);
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("reveal", "reveal--in"));
    };
  }, [pathname]);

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
    </>
  );
}
