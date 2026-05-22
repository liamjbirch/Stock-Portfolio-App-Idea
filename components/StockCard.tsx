import React from 'react';
import TradingViewWidget from './TradingViewWidget';
import type { PortfolioStock } from '../types';
import { getStockMarketData, formatCurrency, formatPercent } from '../utils';
import { Landmark, TrendingUp, Compass, Hash } from 'lucide-react';

interface EnhancedStockCardProps extends PortfolioStock {
  portfolioTotalValue: number;
}

const StockCard: React.FC<EnhancedStockCardProps> = (stock) => {
  const { symbol, exchange, name, sector, beta, divYield, weight, portfolioTotalValue } = stock;
  const metrics = getStockMarketData(stock);
  const allocatedValue = (portfolioTotalValue * weight) / 100;
  const shares = allocatedValue / metrics.currentPrice;

  return (
    <div className="bg-[#0b0f19] border border-slate-800 rounded-lg p-3 hover:border-emerald-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.06)] flex flex-col justify-between group">
      
      {/* TradingView Mini Widget Quote */}
      <div className="pb-3 border-b border-slate-900">
        <TradingViewWidget symbol={symbol} exchange={exchange} />
      </div>

      {/* Corporate Metadata Ticker */}
      <div className="pt-3 space-y-2 text-xs font-mono">
        <div className="flex items-center justify-between text-slate-400">
          <span className="flex items-center text-[10px] text-slate-500">
            <Compass className="w-3 h-3 mr-1 text-slate-600 group-hover:text-emerald-400" />
            SECTOR
          </span>
          <span className="text-slate-200 capitalize font-medium text-right truncate max-w-[150px]" title={sector}>
            {sector}
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-400">
          <span className="flex items-center text-[10px] text-slate-500">
            <Hash className="w-3 h-3 mr-1 text-slate-600" />
            PORTFOLIO WEIGHT
          </span>
          <span className="text-slate-100 font-bold">
            {weight.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-center justify-between text-slate-400">
          <span className="flex items-center text-[10px] text-slate-500">
            <Landmark className="w-3 h-3 mr-1 text-slate-600" />
            VIRTUAL CAP HELD
          </span>
          <span className="text-emerald-400 font-bold">
            {formatCurrency(allocatedValue)}
          </span>
        </div>

        {/* Dense Institutional Double Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-900/60 text-[10px] text-slate-500">
          <div className="bg-slate-950 p-1.5 rounded border border-slate-900 text-center">
            <div className="text-[8px] text-slate-500 uppercase">SYS RISK (β)</div>
            <div className="font-bold text-slate-300 mt-0.5">{beta.toFixed(2)}x</div>
          </div>
          <div className="bg-slate-950 p-1.5 rounded border border-slate-900 text-center">
            <div className="text-[8px] text-slate-500 uppercase">DIV YIELD</div>
            <div className="font-bold text-slate-300 mt-0.5">{divYield.toFixed(2)}%</div>
          </div>
        </div>

        {/* Virtual Shares Ticker */}
        <div className="flex items-center justify-between text-[9px] text-slate-500 uppercase pt-1 px-1">
          <span>Virtual Position Size</span>
          <span className="text-slate-400 font-bold">{Math.round(shares).toLocaleString()} Shares</span>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
