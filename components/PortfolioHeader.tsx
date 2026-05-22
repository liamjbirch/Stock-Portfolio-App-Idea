import React from 'react';
import type { PortfolioStock } from '../types';
import { getStockMarketData, formatCurrency } from '../utils';
import { ShieldCheck, BarChart3, PieChart, Coins } from 'lucide-react';

interface PortfolioHeaderProps {
  title: string;
  description: string;
  stocks: PortfolioStock[];
  totalValue: number;
}

const PortfolioHeader: React.FC<PortfolioHeaderProps> = ({ title, description, stocks, totalValue }) => {
  // Aggregate Metrics Calculations
  const totalWeight = stocks.reduce((acc, stock) => acc + stock.weight, 0);
  
  // Normalized aggregates when sum !== 100
  const divisor = totalWeight || 1;
  const weightedBeta = stocks.reduce((acc, s) => acc + (s.beta * s.weight), 0) / divisor;
  const weightedYield = stocks.reduce((acc, s) => acc + (s.divYield * s.weight), 0) / divisor;

  // Sector breakdown calculations
  const sectorAllocations = stocks.reduce((acc, stock) => {
    acc[stock.sector] = (acc[stock.sector] || 0) + stock.weight;
    return acc;
  }, {} as Record<string, number>);

  const sortedSectors = Object.entries(sectorAllocations)
    .map(([name, weight]) => ({ name, weight: (weight / divisor) * 100 }))
    .sort((a, b) => b.weight - a.weight);

  // Sector colour coding mapping
  const sectorColors: Record<string, { bg: string, ring: string, text: string }> = {
    'Technology & Software': { bg: 'bg-emerald-500', ring: 'ring-emerald-500/20', text: 'text-emerald-400' },
    'Financial Services': { bg: 'bg-blue-500', ring: 'ring-blue-500/20', text: 'text-blue-400' },
    'Consumer Discretionary': { bg: 'bg-purple-500', ring: 'ring-purple-500/20', text: 'text-purple-400' },
    'Healthcare & Biotech': { bg: 'bg-amber-500', ring: 'ring-amber-500/20', text: 'text-amber-400' },
    'Healthcare & Consumer Staples': { bg: 'bg-rose-500', ring: 'ring-rose-500/20', text: 'text-rose-400' },
    'Media & Entertainment': { bg: 'bg-pink-500', ring: 'ring-pink-500/20', text: 'text-pink-400' },
    'Energy & Infrastructure': { bg: 'bg-indigo-500', ring: 'ring-indigo-505/20', text: 'text-indigo-400' }
  };

  // Beta risk description
  const getBetaDesc = (beta: number) => {
    if (beta < 0.85) return { label: 'DEFENSIVE / LOW VOL', style: 'text-sky-400 bg-sky-950/40 border-sky-800' };
    if (beta <= 1.15) return { label: 'MARKET CORRELATED / COHESIVE', style: 'text-emerald-400 bg-emerald-950/40 border-emerald-800' };
    return { label: 'TACTICAL EXPANSION / VOLATILE GROWTH', style: 'text-amber-400 bg-amber-950/40 border-amber-800' };
  };

  const betaRisk = getBetaDesc(weightedBeta);

  return (
    <div className="bg-[#0b0f19] border border-slate-800/80 rounded-lg p-6 lg:p-8 mb-8 text-slate-100 shadow-[0_4px_30px_rgba(3,7,18,0.4)]">
      {/* Upper Grid: Portfolio Identity vs Aggregated Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Identity Panel (Left 7-columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center space-x-2.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded">
            <span className="w-2 h-2 rounded bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-mono tracking-widest text-[#10b981] font-bold uppercase">
              STRATEGIC PORTFOLIO THESIS
            </span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-display font-extrabold tracking-tight text-white">
            {title}
          </h1>
          
          <p className="text-sm text-slate-400 leading-relaxed max-w-2xl font-sans">
            {description}
          </p>
          
          <div className="pt-2 flex flex-wrap gap-4 items-center text-xs font-mono text-slate-500">
            <div>
              SECURITIES COUNT: <span className="text-slate-200 font-bold">{stocks.length} EQUITIES</span>
            </div>
            <span className="text-slate-800">•</span>
            <div>
              CAPITAL ALLOCATION: <span className="text-slate-200 font-bold">{formatCurrency(totalValue)}</span>
            </div>
            <span className="text-slate-800">•</span>
            <div className="flex items-center">
              STATUS: <span className="ml-1 px-1.5 py-0.5 rounded text-[10px] bg-emerald-950/50 border border-emerald-800/60 text-emerald-400 font-bold uppercase tracking-wider">BALANCED</span>
            </div>
          </div>
        </div>

        {/* Aggregated Institutional Metrics (Right 5-columns) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
          
          {/* Stat 1: Weighted Portfolio Beta */}
          <div className="bg-slate-950 border border-slate-900 rounded p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-slate-500 uppercase">
              <span>WEIGHTED BETA (β)</span>
              <ShieldCheck className="w-3.5 h-3.5 text-slate-600" />
            </div>
            <div className="my-2.5">
              <span className="text-2xl md:text-3xl font-mono font-bold tracking-tight text-white">
                {weightedBeta.toFixed(2)}
              </span>
              <span className="text-xs text-slate-500 ml-1">x</span>
            </div>
            <div className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border text-center whitespace-nowrap mt-1 ${betaRisk.style}`}>
              {betaRisk.label}
            </div>
          </div>

          {/* Stat 2: Weighted Dividend Yield */}
          <div className="bg-slate-950 border border-slate-900 rounded p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-slate-500 uppercase">
              <span>DIVIDEND YIELD</span>
              <Coins className="w-3.5 h-3.5 text-slate-600" />
            </div>
            <div className="my-2.5">
              <span className="text-2xl md:text-3xl font-mono font-bold tracking-tight text-emerald-400">
                {weightedYield.toFixed(2)}
              </span>
              <span className="text-xs text-emerald-600 ml-1">%</span>
            </div>
            <div className="text-[10px] font-mono text-slate-400 text-center mt-1 border border-slate-900 bg-slate-950/20 py-0.5 rounded">
              EST. ANNUAL INCOME
            </div>
          </div>

        </div>
      </div>

      {/* Lower Bar: Sector Volatility & Weight Diversification Progress Matrix */}
      <div className="mt-8 pt-6 border-t border-slate-900/80">
        <div className="flex items-center space-x-2 mb-4">
          <PieChart className="w-4 h-4 text-emerald-500" />
          <h3 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">
            SECTOR DIVERSIFICATION TARGET MATRIX
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sortedSectors.map((sector) => {
            const colorSuite = sectorColors[sector.name] || { bg: 'bg-slate-500', ring: 'ring-slate-500/20', text: 'text-slate-400' };
            return (
              <div key={sector.name} className="bg-slate-950/50 border border-slate-900 p-3 rounded">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
                  <span className="truncate max-w-[150px]" title={sector.name}>{sector.name}</span>
                  <span className="font-mono text-slate-400 font-bold">{sector.weight.toFixed(1)}%</span>
                </div>
                {/* Visual horizontal track bar */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${colorSuite.bg} rounded-full transition-all duration-500`}
                    style={{ width: `${sector.weight}%` }}
                  />
                </div>
              </div>
            );
          })}
          {stocks.length === 0 && (
            <div className="col-span-full text-xs font-mono text-slate-500 py-2 border border-dashed border-slate-800 rounded text-center">
              NO PORTFOLIO CONSTITUENTS AVAILABLE. CONFIGURE TO ACTIVATE ALLOCATIONS.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioHeader;
