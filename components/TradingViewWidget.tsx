
import React, { useEffect, useRef, memo } from 'react';

interface TradingViewWidgetProps {
  symbol: string;
  exchange: 'NASDAQ' | 'NYSE';
}

const TradingViewWidget: React.FC<TradingViewWidgetProps> = ({ symbol, exchange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isWidgetLoaded = useRef(false);

  useEffect(() => {
    // Clear the container on symbol change to avoid multiple widgets.
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "symbol": `${exchange}:${symbol}`,
      "colorTheme": "dark",
      "isTransparent": true,
      "locale": "en",
      "width": "100%"
    });

    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    // No need for isWidgetLoaded.current check, useEffect handles re-renders.
  }, [symbol, exchange]);

  return (
    <div className="tradingview-widget-container h-[106px] w-full" ref={containerRef}>
      <div className="tradingview-widget-container__widget h-full w-full"></div>
    </div>
  );
};

export default memo(TradingViewWidget);