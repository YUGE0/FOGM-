import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || (import.meta.env.DEV ? "1x00000000000000000000BB" : "");

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve();
  const existing = document.querySelector("script[data-turnstile]");
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Captcha failed to load.")), { once: true });
    });
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.dataset.turnstile = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Captcha failed to load."));
    document.head.appendChild(script);
  });
}

const TurnstileField = forwardRef(function TurnstileField({ theme = "dark" }, ref) {
  const hostRef = useRef(null);
  const widgetId = useRef(null);
  const pending = useRef(null);
  const ready = useRef(null);

  useImperativeHandle(ref, () => ({
    execute() {
      return new Promise(async (resolve, reject) => {
        try {
          await (ready.current || loadTurnstile());
          if (widgetId.current == null || !window.turnstile) {
            throw new Error("Captcha is not ready. Please try again.");
          }
          pending.current = { resolve, reject };
          window.turnstile.reset(widgetId.current);
          window.turnstile.execute(widgetId.current);
        } catch (error) {
          pending.current = null;
          reject(error instanceof Error ? error : new Error("Captcha could not be verified."));
        }
      });
    },
  }));

  useEffect(() => {
    let cancelled = false;

    ready.current = (async () => {
      if (!SITE_KEY || !hostRef.current) return;
      await loadTurnstile();
      if (cancelled || !hostRef.current || !window.turnstile) return;
      if (widgetId.current != null) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
      hostRef.current.innerHTML = "";
      widgetId.current = window.turnstile.render(hostRef.current, {
        sitekey: SITE_KEY,
        theme,
        execution: "execute",
        appearance: "interaction-only",
        callback: (token) => {
          pending.current?.resolve(token);
          pending.current = null;
        },
        "expired-callback": () => {
          pending.current?.reject(new Error("Captcha expired. Please try again."));
          pending.current = null;
        },
        "error-callback": () => {
          pending.current?.reject(new Error("Captcha could not be verified. Please try again."));
          pending.current = null;
        },
      });
    })();

    return () => {
      cancelled = true;
      pending.current?.reject(new Error("Captcha was cancelled."));
      pending.current = null;
      if (widgetId.current != null && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [theme]);

  return <div ref={hostRef} />;
});

export default TurnstileField;
