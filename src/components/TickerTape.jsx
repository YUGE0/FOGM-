import { useEffect, useRef } from "react";

const SCRIPT_SRC = "https://widgets.tradingview-widget.com/w/en/tv-ticker-tape.js";

const SYMBOLS = [
  "FOREXCOM:SPXUSD",
  "FOREXCOM:NSXUSD",
  "FOREXCOM:DJI",
  "FX:EURUSD",
  "BITSTAMP:BTCUSD",
  "BITSTAMP:ETHUSD",
  "CMCMARKETS:GOLD",
  "FOREXCOM:GBPUSD",
  "FX:EURUSD",
  "FOREXCOM:USDJPY",
  "OANDA:XAUUSD",
  "FOREXCOM:SILVER",
  "FOREXCOM:USOIL",
  "FOREXCOM:NATURALGAS",
].join(",");

/**
 * TradingView ticker tape. <tv-ticker-tape> is a custom element defined by a
 * module script, so the script is loaded once into <head> and the element is
 * created imperatively rather than rendered by React.
 */
export default function TickerTape() {
  const host = useRef(null);

  useEffect(() => {
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.type = "module";
      script.src = SCRIPT_SRC;
      document.head.appendChild(script);
    }

    const el = host.current;
    if (!el) return;
    el.innerHTML = "";

    const tape = document.createElement("tv-ticker-tape");
    tape.setAttribute("symbols", SYMBOLS);
    tape.setAttribute("direction", "horizontal");
    tape.setAttribute("line-chart-type", "Area");
    tape.setAttribute("item-size", "normal");
    tape.setAttribute("hover-type", "chart-performance-grid");
    tape.setAttribute("theme", "dark");
    tape.setAttribute("transparent", "");
    el.appendChild(tape);

    return () => {
      el.innerHTML = "";
    };
  }, []);

  return <div className="ticker-tape" ref={host} aria-hidden="true" />;
}
