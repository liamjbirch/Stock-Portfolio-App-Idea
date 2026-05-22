import React, { useEffect, useRef, memo } from 'react';

interface TradingViewAdvancedChartProps {
  symbol: string;
  exchange: 'NASDAQ' | 'NYSE';
}

const TradingViewAdvancedChart: React.FC<TradingViewAdvancedChartProps> = ({ symbol, exchange }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Clear out container contents on change to avoid double widget mounts
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": `${exchange}:${symbol}`,
      "interval": "D",
      "timezone": "Etc/UTC",
      "theme": "dark",
      "style": "1",
      "locale": "en",
      "enable_publishing": false,
      "hide_side_toolbar": false,
      "allow_symbol_change": false,
      "calendar": false,
      "support_host": "https://www.tradingview.com"
    });

    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }
  }, [symbol, exchange]);

  return (
    <div className="tradingview-widget-container w-full h-[480px] md:h-[550px] bg-[#0c101d] rounded-lg border border-slate-800 overflow-hidden flex flex-col" ref={containerRef}>
      <div className="tradingview-widget-container__widget flex-grow w-full h-full"></div>
    </div>
  );
};

export default memo(TradingViewAdvancedChart);
