import { useEffect, useRef, memo } from "react";

function TradingViewWidget() {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
        {
          "colorTheme": "dark",
          "locale": "en",
          "largeChartUrl": "",
          "isTransparent": true,
          "showSymbolLogo": true,
          "backgroundColor": "#0F0F0F",
          "support_host": "https://www.tradingview.com",
          "width": "100%",
          "height": "100%",
          "symbolsGroups": [
            {
              "name": "Futures",
              "symbols": [
                {
                  "name": "CMCMARKETS:GOLD",
                  "displayName": "Gold"
                },
                {
                  "name": "CAPITALCOM:SILVER",
                  "displayName": "Silver"
                },
                {
                  "name": "CAPITALCOM:PLATINUM",
                  "displayName": ""
                },
                {
                  "name": "CAPITALCOM:COPPER",
                  "displayName": "Copper"
                }
              ]
            }
          ]
        }`;
    container.current.appendChild(script);
  }, []);

  return (
    <div className="tradingview-widget-container" ref={container}>
      <div className="tradingview-widget-container__widget"></div>
      {/* <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/markets/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Market summary</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div> */}
    </div>
  );
}

export default memo(TradingViewWidget);
