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
    <div className="redirect-modal" role="presentation" onClick={() => setTarget(null)}>
      <div
        className="redirect-modal__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="redirect-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="redirect-modal__close" aria-label="Close" onClick={() => setTarget(null)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="redirect-modal__logo">
          <Logo />
        </div>

        <h2 id="redirect-modal-title">
          {target.signup ? "You're registering through FOGM" : "You're logging in through FOGM"}
        </h2>

        <p>
          In the UAE, you are introduced by <strong>FastOne Global Markets LLC</strong>, a
          promoting and introducing entity licensed by the UAE Capital Market Authority (CMA). It
          handles introductions only — it does not hold client funds or execute trades.
        </p>
        <p>
          Your trading account is opened and held with{" "}
          <strong>FastOne Global Financial Markets Limited</strong>, regulated by the Financial
          Services Commission (FSC) of Mauritius.
        </p>

        <div className="redirect-modal__bar" role="status" aria-live="polite">
          <div className="redirect-modal__bar-row">
            <span>Redirecting you to {action}</span>
            <strong>
              {Math.max(left, 0)} {left === 1 ? "second" : "seconds"}
            </strong>
          </div>
          <div className="redirect-modal__track">
            <div
              className="redirect-modal__progress"
              style={{ width: `${(1 - Math.max(left, 0) / SECONDS) * 100}%` }}
            />
          </div>
        </div>

        <a ref={continueRef} href={target.href} data-direct className="btn btn--primary redirect-modal__cta">
          Continue now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
        <button className="redirect-modal__cancel" onClick={() => setTarget(null)}>
          Cancel
        </button>
      </div>
    </div>
  );
}
