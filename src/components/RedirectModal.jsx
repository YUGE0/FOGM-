import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const APP_HOST = "app.fogm.com";
const SECONDS = 5;
const REDIRECT_POPUP = false;

export default function RedirectModal() {
  const [target, setTarget] = useState(null);
  const [left, setLeft] = useState(SECONDS);
  const continueRef = useRef(null);

  useEffect(() => {
    if (!REDIRECT_POPUP) return;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.hasAttribute("data-direct")) return;
      let url;
      try {
        url = new URL(a.href);
      } catch {
        return;
      }
      if (url.hostname !== APP_HOST) return;
      e.preventDefault();
      setLeft(SECONDS);
      setTarget({ href: url.href, signup: url.pathname.startsWith("/signup") });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!target) return;
    document.body.style.overflow = "hidden";
    continueRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setTarget(null);
    document.addEventListener("keydown", onKey);
    const tick = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      clearInterval(tick);
    };
  }, [target]);

  useEffect(() => {
    if (target && left <= 0) window.location.assign(target.href);
  }, [left, target]);

  if (!REDIRECT_POPUP || !target) return null;

  const action = target.signup ? "registration" : "login";

  return (
    <div className="fixed inset-0 z-[2000] grid place-items-center bg-[rgba(10,12,30,0.55)] p-5 backdrop-blur-[6px]" role="presentation" onClick={() => setTarget(null)}>
      <div
        className="relative max-h-[calc(100vh-40px)] w-[min(100%,480px)] overflow-y-auto rounded-[26px] border border-white/[0.09] bg-[#0c1830] px-9 pt-10 pb-7 text-center shadow-[0_24px_60px_rgba(0,0,0,0.35)] max-[640px]:px-[22px] max-[640px]:pt-[34px] max-[640px]:pb-[22px]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="redirect-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="absolute top-3.5 right-3.5 grid h-[34px] w-[34px] place-items-center rounded-full text-[#8394b5] hover:bg-white/[0.08] hover:text-[#eaf0ff]" aria-label="Close" onClick={() => setTarget(null)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="mb-5 flex justify-center">
          <Logo />
        </div>

        <h2 id="redirect-modal-title" className="mt-5 mb-3.5 text-[1.6rem] max-[640px]:text-[1.35rem]">
          {target.signup ? "You're registering through FOGM" : "You're logging in through FOGM"}
        </h2>

        <p className="text-[0.94rem] leading-[1.65] text-[#a3b3d1]">
          In the UAE, you are introduced by <strong className="text-[#eaf0ff]">FastOne Global Markets LLC</strong>, a
          promoting and introducing entity licensed by the UAE Capital Market Authority (CMA). It
          handles introductions only — it does not hold client funds or execute trades.
        </p>
        <p className="mt-3.5 text-[0.94rem] leading-[1.65] text-[#a3b3d1]">
          Your trading account is opened and held with{" "}
          <strong className="text-[#eaf0ff]">FastOne Global Financial Markets Limited</strong>, regulated by the Financial
          Services Commission (FSC) of Mauritius.
        </p>

        <div className="mt-[26px]" role="status" aria-live="polite">
          <div className="mb-2.5 flex items-baseline justify-between gap-4 text-[0.92rem]">
            <span className="text-[#8394b5]">Redirecting you to {action}</span>
            <strong className="font-semibold whitespace-nowrap text-[#1747e6]">
              {Math.max(left, 0)} {left === 1 ? "second" : "seconds"}
            </strong>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.09]">
            <div
              className="h-full rounded-full bg-[#1747e6] transition-[width] duration-1000 ease-linear"
              style={{ width: `${(1 - Math.max(left, 0) / SECONDS) * 100}%` }}
            />
          </div>
        </div>

        <a ref={continueRef} href={target.href} data-direct className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1747e6] px-8 py-[15px] font-semibold text-white">
          Continue now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <button className="mt-2.5 px-4 py-2 text-[0.86rem] text-[#8394b5] hover:text-[#eaf0ff]" onClick={() => setTarget(null)}>
          Cancel
        </button>
      </div>
    </div>
  );
}
