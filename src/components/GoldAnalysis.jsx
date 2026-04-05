// TradingViewWidget.jsx
import { useEffect, useRef, memo } from "react";
import "../index.css";

function TradingViewWidget() {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-technical-analysis.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
        {
          "colorTheme": "dark",
          "displayMode": "single",
          "isTransparent": true,
          "locale": "en",
          "interval": "1m",
          "disableInterval": false,
          "width": "100%",
          "height": "100%",
          "symbol": "OANDA:XAUUSD",
          "showIntervalTabs": true
        }`;
    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      {/* <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/symbols/XAUUSD/?exchange=OANDA"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">XAUUSD analysis</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div> */}
    </div>
  );
}

export default memo(TradingViewWidget);
