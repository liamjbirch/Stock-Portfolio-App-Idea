import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, LayoutDashboard, Sliders, Server, Globe } from 'lucide-react';
import type { PortfolioStock } from '../types';
import { getStockMarketData, formatCurrency, formatPercent } from '../utils';

interface HeaderProps {
  currentPage: 'view' | 'edit';
  setPage: (page: 'view' | 'edit') => void;
  portfolioStocks: PortfolioStock[];
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage, portfolioStocks }) => {
  const [estTime, setEstTime] = useState('');
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      // UTC Time
      setUtcTime(now.getUTCHours().toString().padStart(2, '0') + ':' + 
                 now.getUTCMinutes().toString().padStart(2, '0') + ':' + 
                 now.getUTCSeconds().toString().padStart(2, '0'));
                 
      // NY Time (EST)
      const nyString = now.toLocaleTimeString('en-US', {
        timeZone: 'America/New_York',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setEstTime(nyString);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-[#090d16] border-b border-slate-905 w-full sticky top-0 z-50 text-slate-200">
      {/* Live Scrolling Ticker Ribbon */}
      <div className="bg-[#04060b] border-b border-slate-900/60 h-8 flex items-center overflow-hidden text-xs font-mono relative">
        <div className="absolute left-0 bottom-0 top-0 bg-[#04060b] px-3 flex items-center font-bold text-emerald-500 border-r border-slate-800 z-10 select-none shadow-[2px_0_10px_rgba(4,6,11,0.9)]">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping mr-2"></span>
          LIVE FEED
        </div>
        
        {/* Continuous horizontal scrolling container */}
        <div className="flex whitespace-nowrap animate-[marquee_50s_linear_infinite] pl-24 hover:[animation-play-state:paused] cursor-grab">
          {/* Double the list to ensure gap-free looping */}
          {[...portfolioStocks, ...portfolioStocks, ...portfolioStocks].map((stock, idx) => {
            const data = getStockMarketData(stock);
            const isUp = data.pctChange >= 0;
            return (
              <div 
                key={`${stock.symbol}-${idx}`} 
                className="inline-flex items-center mx-6 text-slate-300 hover:text-white transition-colors duration-200"
              >
                <img 
                  src={stock.logoUrl} 
                  alt="" 
                  className="w-3.5 h-3.5 rounded-full mr-1.5 object-contain bg-white"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="font-bold text-slate-100">{stock.symbol}</span>
                <span className="ml-1.5 text-slate-400">{formatCurrency(data.currentPrice)}</span>
                <span className={`ml-2 flex items-center font-semibold ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {isUp ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {formatPercent(data.pctChange)}
                </span>
                <span className="text-slate-600 block pl-3">|</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo and Workstation title */}
        <div className="flex items-center space-x-3.5">
          <div className="w-9 h-9 rounded bg-emerald-600/10 border border-emerald-500/25 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <span className="font-display font-semibold text-emerald-400 tracking-wider text-base">FS</span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-extrabold tracking-tight text-white text-lg">FINPORTFOLIO</span>
              <span className="bg-slate-800 text-[10px] font-mono font-medium text-slate-400 px-1.5 py-0.5 rounded uppercase tracking-wider">v2.4 PRO</span>
            </div>
            <p className="text-[11px] font-mono tracking-widest text-[#10b981] uppercase mt-0.5 flex items-center">
              <Server className="w-2.5 h-2.5 mr-1" />
              Institutional Asset Workstation
            </p>
          </div>
        </div>

        {/* Navigation Control Modules */}
        <div className="flex items-center space-x-1.5 bg-slate-950 p-1 border border-slate-800/80 rounded">
          <button
            onClick={() => setPage('view')}
            className={`flex items-center px-4 py-2 text-xs font-semibold rounded transition-all duration-250 cursor-pointer ${
              currentPage === 'view'
                ? 'bg-[#10b981]/15 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.05)]'
                : 'text-slate-400 hover:text-slate-100 border border-transparent'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 mr-1.5" />
            Terminal Dashboard
          </button>
          <button
            onClick={() => setPage('edit')}
            className={`flex items-center px-4 py-2 text-xs font-semibold rounded transition-all duration-250 cursor-pointer ${
              currentPage === 'edit'
                ? 'bg-[#10b981]/15 text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.05)]'
                : 'text-slate-400 hover:text-slate-100 border border-transparent'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 mr-1.5" />
            Structure Configurator
          </button>
        </div>

        {/* Global Market Clocks */}
        <div className="hidden lg:flex items-center space-x-4 text-xs font-mono">
          <div className="border-r border-slate-800/80 pr-4 text-right">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest">NYSE (EST)</div>
            <div className="text-slate-200 mt-0.5 font-bold tracking-wider">{estTime || '09:30:00'}</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest flex items-center justify-end">
              <Globe className="w-3 h-3 mr-1 text-slate-600" />
              LONDON (UTC)
            </div>
            <div className="text-emerald-400 mt-0.5 font-bold tracking-wider">{utcTime || '14:30:00'}</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.33333%, 0, 0); }
        }
      `}</style>
    </header>
  );
};

export default Header;
