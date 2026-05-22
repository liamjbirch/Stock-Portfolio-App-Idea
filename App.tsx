import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import PortfolioHeader from './components/PortfolioHeader';
import StockCard from './components/StockCard';
import PortfolioEditor from './components/PortfolioEditor';
import TradingViewAdvancedChart from './components/TradingViewAdvancedChart';
import type { Portfolio, PortfolioStock } from './types';
import { allStocks } from './data/stocks';
import { getStockMarketData, formatCurrency, formatPercent } from './utils';
import { 
  Grid, 
  Terminal, 
  ArrowUpRight, 
  ChevronRight, 
  TrendingUp, 
  TrendingDown, 
  Landmark, 
  FileSpreadsheet,
  Activity
} from 'lucide-react';

// Institutional weighted composition (Sums precisely to 100.00%)
const initialConstituentsWithWeights = [
  { symbol: 'NVDA', weight: 15.0 },
  { symbol: 'AAPL', weight: 12.0 },
  { symbol: 'MSFT', weight: 12.0 },
  { symbol: 'GOOGL', weight: 10.0 },
  { symbol: 'AMZN', weight: 8.0 },
  { symbol: 'JPM', weight: 8.0 },
  { symbol: 'V', weight: 8.0 },
  { symbol: 'PFE', weight: 8.0 },
  { symbol: 'WMT', weight: 6.0 },
  { symbol: 'TSLA', weight: 5.0 },
  { symbol: 'BAC', weight: 4.0 },
  { symbol: 'DIS', weight: 4.0 }
];

const mappedInitialStocks: PortfolioStock[] = initialConstituentsWithWeights.map(item => {
  const stockBase = allStocks.find(s => s.symbol === item.symbol)!;
  return {
    ...stockBase,
    weight: item.weight
  };
});

const initialPortfolio: Portfolio = {
  title: "Tech Innovators & Financial Giants Portfolio",
  description: "An institutional-grade portfolio blending leading high-beta technology catalysts with established, stable financial institutions and value equities. Designed for balanced compounding, capital preservation, and index alpha.",
  stocks: mappedInitialStocks,
  totalValue: 10000000, // $10M base virtual allocation fund
};

const App: React.FC = () => {
  const [page, setPage] = useState<'view' | 'edit'>('view');
  const [viewMode, setViewMode] = useState<'terminal' | 'grid'>('terminal');
  const [portfolio, setPortfolio] = useState<Portfolio>(initialPortfolio);
  
  // Track selected stock in the analyst terminal view
  const [selectedSymbol, setSelectedSymbol] = useState<string>(() => {
    return portfolio.stocks[0]?.symbol || 'NVDA';
  });

  const handleSavePortfolio = (updatedPortfolio: Portfolio) => {
    setPortfolio(updatedPortfolio);
    // Auto-select the first constituent in the updated portfolio to avoid broken references
    if (updatedPortfolio.stocks.length > 0) {
      setSelectedSymbol(updatedPortfolio.stocks[0].symbol);
    }
    setPage('view');
  };

  // Find currently selected stock details
  const selectedStockDetails = useMemo(() => {
    const found = portfolio.stocks.find(s => s.symbol === selectedSymbol);
    // Fallback if the stock was removed in the editor
    return found || portfolio.stocks[0] || null;
  }, [portfolio.stocks, selectedSymbol]);

  // Fallback check to keep the state synchronized
  React.useEffect(() => {
    if (selectedStockDetails && selectedStockDetails.symbol !== selectedSymbol) {
      setSelectedSymbol(selectedStockDetails.symbol);
    }
  }, [selectedStockDetails, selectedSymbol]);

  // Aggregate Metrics for Header summary
  const statsSummary = useMemo(() => {
    if (portfolio.stocks.length === 0) return { totalVal: 0, gainLoss: 0, pct: 0 };
    
    let totalCap = portfolio.totalValue;
    let weightSum = portfolio.stocks.reduce((sum, s) => sum + s.weight, 0) || 1;
    
    // Day variance dollar gain
    const gainSum = portfolio.stocks.reduce((acc, stock) => {
      const metrics = getStockMarketData(stock);
      const allocation = (totalCap * stock.weight) / weightSum;
      return acc + (allocation * (metrics.pctChange / 100));
    }, 0);

    const averageChange = portfolio.stocks.reduce((acc, stock) => {
      const metrics = getStockMarketData(stock);
      return acc + (metrics.pctChange * (stock.weight / weightSum));
    }, 0);

    return {
      totalVal: totalCap + gainSum,
      gainLoss: gainSum,
      pct: averageChange
    };
  }, [portfolio.stocks, portfolio.totalValue]);

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans flex flex-col selection:bg-emerald-500/30 selection:text-emerald-400">
      
      {/* Sleek Terminal Nav with scrolling price ticker of constituent stocks */}
      <Header 
        currentPage={page} 
        setPage={setPage} 
        portfolioStocks={portfolio.stocks} 
      />
      
      {page === 'view' ? (
        <>
          <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            
            {/* Multi-column Core Analytics panel */}
            <PortfolioHeader 
              title={portfolio.title} 
              description={portfolio.description} 
              stocks={portfolio.stocks}
              totalValue={portfolio.totalValue}
            />

            {portfolio.stocks.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-slate-800 rounded bg-[#0b0f19] flex flex-col items-center justify-center">
                <p className="text-slate-500 font-mono text-sm mb-4">PORTFOLIO CONSTITUENTS ARE CURRENTLY EMPTY</p>
                <button 
                  onClick={() => setPage('edit')} 
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold rounded shadow cursor-pointer"
                >
                  Configure Allocations
                </button>
              </div>
            ) : (
              <>
                {/* Control bar for Dual View Modes */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#0b0f19] border border-slate-850 p-4 rounded-lg mb-6 gap-4">
                  {/* Performance Indicators */}
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                      <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">CURRENT SESSION DRIFT</span>
                    </div>
                    <div>
                      <div className="text-xs font-mono text-slate-500 uppercase">PORTFOLIO MARKET VALUE</div>
                      <div className="text-sm font-mono font-bold text-white flex items-center mt-0.5">
                        {formatCurrency(statsSummary.totalVal)}
                        <span className={`ml-2 text-xs flex items-center font-bold ${statsSummary.gainLoss >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {statsSummary.gainLoss >= 0 ? '+' : ''}
                          {formatCurrency(statsSummary.gainLoss)} ({statsSummary.pct >= 0 ? '+' : ''}{statsSummary.pct.toFixed(2)}%)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dual Mode buttons */}
                  <div className="flex items-center space-x-1.5 p-1 bg-slate-950 border border-slate-800 rounded">
                    <button
                      onClick={() => setViewMode('terminal')}
                      className={`inline-flex items-center px-3 py-1.5 text-xs font-mono font-bold rounded cursor-pointer ${
                        viewMode === 'terminal'
                          ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <Terminal className="w-3.5 h-3.5 mr-1.5" />
                      Analyst Terminal
                    </button>
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`inline-flex items-center px-3 py-1.5 text-xs font-mono font-bold rounded cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <Grid className="w-3.5 h-3.5 mr-1.5" />
                      Executive Grid
                    </button>
                  </div>
                </div>

                {/* Main Views Container */}
                {viewMode === 'grid' ? (
                  /* EXECUTIVE GRID VIEW */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {portfolio.stocks.map((stock) => (
                      <StockCard 
                        key={stock.symbol} 
                        {...stock} 
                        portfolioTotalValue={portfolio.totalValue} 
                      />
                    ))}
                  </div>
                ) : (
                  /* TERMINAL ANALYST VIEW (Split Panel Layout) */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left: Securities Ledger Board (7 columns) */}
                    <div className="lg:col-span-7 bg-[#0b0f19] border border-slate-850 rounded-lg overflow-hidden flex flex-col shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
                      <div className="p-4 bg-slate-900 border-b border-slate-850 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">Constituent Portfolio Ledger</h2>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded uppercase border border-slate-850">LEDGER STATE: LOCKED</span>
                      </div>

                      {/* Dense Ledger Table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-slate-850 text-[10px] font-mono tracking-widest text-slate-500 uppercase bg-[#070b13]">
                              <th className="p-3 pl-4">SEC. ID</th>
                              <th className="p-3">SECTOR</th>
                              <th className="p-3 text-right">WEIGHT</th>
                              <th className="p-3 text-right">SESS. PRICE</th>
                              <th className="p-3 text-right">DRIFT (%)</th>
                              <th className="p-3 text-right">VIRTUAL CAP</th>
                              <th className="p-3"></th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900 font-mono">
                            {portfolio.stocks.map((stock) => {
                              const marketData = getStockMarketData(stock);
                              const isSelected = stock.symbol === selectedSymbol;
                              const isGreen = marketData.pctChange >= 0;
                              const dollarsHeld = (portfolio.totalValue * stock.weight) / 100;

                              return (
                                <tr 
                                  key={stock.symbol}
                                  onClick={() => setSelectedSymbol(stock.symbol)}
                                  className={`group hover:bg-[#10b981]/5 transition-colors duration-150 cursor-pointer ${
                                    isSelected ? 'bg-slate-900/90 border-l-2 border-emerald-500' : ''
                                  }`}
                                >
                                  {/* Ticker & Exchange */}
                                  <td className="p-3 pl-4 flex items-center space-x-2.5">
                                    <div className="relative shrink-0">
                                      <img 
                                        src={stock.logoUrl} 
                                        alt="" 
                                        className="w-6 h-6 rounded-full bg-white object-contain p-0.5 border border-slate-850" 
                                      />
                                    </div>
                                    <div>
                                      <div className="font-bold text-slate-100 flex items-center">
                                        {stock.symbol}
                                        {isSelected && <span className="ml-1 w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>}
                                      </div>
                                      <div className="text-[9px] text-slate-500">{stock.exchange}</div>
                                    </div>
                                  </td>

                                  {/* Sector */}
                                  <td className="p-3 text-slate-400 text-[11px] font-sans truncate max-w-[120px]">
                                    {stock.sector}
                                  </td>

                                  {/* Allocation Weight */}
                                  <td className="p-3 text-right text-slate-200 font-bold">
                                    {stock.weight.toFixed(1)}%
                                  </td>

                                  {/* Simulated Price */}
                                  <td className="p-3 text-right text-slate-300 font-semibold font-mono">
                                    {formatCurrency(marketData.currentPrice)}
                                  </td>

                                  {/* Session Drift % */}
                                  <td className="p-3 text-right">
                                    <span className={`inline-flex items-center font-bold font-mono px-1.5 py-0.5 rounded text-[10px] ${
                                      isGreen 
                                        ? 'bg-emerald-950/20 text-emerald-400 border border-emerald-900/40' 
                                        : 'bg-rose-950/20 text-rose-400 border border-rose-900/40'
                                    }`}>
                                      {isGreen ? '▲' : '▼'} {Math.abs(marketData.pctChange).toFixed(2)}%
                                    </span>
                                  </td>

                                  {/* Net Value Allocation */}
                                  <td className="p-3 text-right font-medium text-slate-400 text-[11px]">
                                    {formatCurrency(dollarsHeld)}
                                  </td>

                                  {/* Action Indicator */}
                                  <td className="p-3 text-right pr-4 text-slate-600 group-hover:text-emerald-400">
                                    <ChevronRight className="w-4 h-4 ml-auto" />
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Right: Technical Dossier & Active TradingView Advanced Chart (5 columns) */}
                    <div className="lg:col-span-5 space-y-4">
                      {selectedStockDetails ? (
                        <div className="bg-[#0b0f19] border border-slate-850 rounded-lg p-5 shadow-[0_4px_25px_rgba(0,0,0,0.5)] space-y-4">
                          
                          {/* Selected Header Info */}
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3">
                              <img 
                                src={selectedStockDetails.logoUrl} 
                                alt="" 
                                className="w-10 h-10 rounded-full bg-white object-contain p-0.5 border border-slate-800" 
                              />
                              <div>
                                <div className="flex items-center space-x-2">
                                  <h3 className="text-base font-bold text-white font-mono">{selectedStockDetails.symbol}</h3>
                                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase tracking-widest">{selectedStockDetails.exchange}</span>
                                </div>
                                <p className="text-xs text-slate-400 truncate max-w-[200px]" title={selectedStockDetails.name}>{selectedStockDetails.name}</p>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <span className="text-[10px] font-mono text-slate-500 block uppercase">Sector Classification</span>
                              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/20 border border-emerald-900/30 px-2 py-0.5 rounded block mt-1">{selectedStockDetails.sector}</span>
                            </div>
                          </div>

                          {/* Dense stats bar specific to stock */}
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-900">
                            <div className="bg-slate-950 border border-slate-900 p-2.5 rounded font-mono">
                              <div className="text-[9px] text-slate-500 uppercase">Weight Allocation</div>
                              <div className="text-sm font-bold text-slate-200 mt-1">{selectedStockDetails.weight.toFixed(1)}%</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">
                                {formatCurrency((portfolio.totalValue * selectedStockDetails.weight) / 100)}
                              </div>
                            </div>

                            <div className="bg-slate-950 border border-slate-900 p-2.5 rounded font-mono">
                              <div className="text-[9px] text-slate-500 uppercase">Systemic Beta (β)</div>
                              <div className="text-sm font-bold text-slate-200 mt-1">{selectedStockDetails.beta.toFixed(2)}x</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">S&P 500 relative</div>
                            </div>

                            <div className="bg-slate-950 border border-slate-900 p-2.5 rounded font-mono col-span-2 sm:col-span-1">
                              <div className="text-[9px] text-slate-500 uppercase">Dividend Yield</div>
                              <div className="text-sm font-bold text-slate-200 mt-1">{selectedStockDetails.divYield.toFixed(2)}%</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">Annual yield</div>
                            </div>
                          </div>

                          {/* TV Chart embed */}
                          <div className="pt-2">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Dynamic Advanced chart</span>
                              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/20 px-1.5 py-0.5 rounded border border-emerald-900/20 flex items-center">
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping mr-1"></span>
                                DATA FEED SYNCHRONIZED
                              </span>
                            </div>
                            
                            <TradingViewAdvancedChart 
                              symbol={selectedStockDetails.symbol} 
                              exchange={selectedStockDetails.exchange} 
                            />
                          </div>

                        </div>
                      ) : (
                        <div className="bg-[#0b0f19] border border-slate-850 rounded-lg p-12 text-center text-slate-500 font-mono text-xs">
                          NO ACTIVE SECURITIES DIRECTED. SELECT Ticker TO LOAD INTEGRATED ANALYSIS DOSSIER.
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </>
            )}

          </main>
          
          {/* Institutional footer */}
          <footer className="text-center py-6 mt-12 bg-[#090d16] border-t border-slate-900/60 font-mono text-slate-600 text-[10px] tracking-widest">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
              <p>&copy; 2026 FINPORTFOLIO ANALYTICS WORKSTATION. ALL RIGHTS RESERVED.</p>
              <p className="text-[9px] text-slate-705 uppercase">
                DISCLAIMER: DEMONSTRATIVE PROBABILITY PROJECTION MODEL ONLY. DATA FEEDS DELIVER SIMULATED AND VIRTUAL SECURITIES STATISTICS FOR MANDATE TESTING. NO DIRECT REAL FINANCIAL ADVISORY STATED.
              </p>
            </div>
          </footer>
        </>
      ) : (
        /* PORTFOLIO EDITOR / SPECIFICATION TERMINAL */
        <PortfolioEditor 
          currentPortfolio={portfolio}
          allStocks={allStocks}
          onSave={handleSavePortfolio}
        />
      )}
    </div>
  );
};

export default App;
