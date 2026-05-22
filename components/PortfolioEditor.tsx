import React, { useState, useMemo, useEffect } from 'react';
import type { Portfolio, Stock, PortfolioStock } from '../types';
import { 
  Building, 
  Search, 
  Scale, 
  Undo, 
  AlertTriangle, 
  CheckCircle, 
  DollarSign, 
  Plus, 
  Minus,
  Briefcase,
  FileText
} from 'lucide-react';

interface PortfolioEditorProps {
  currentPortfolio: Portfolio;
  allStocks: Stock[];
  onSave: (updatedPortfolio: Portfolio) => void;
}

const PortfolioEditor: React.FC<PortfolioEditorProps> = ({ currentPortfolio, allStocks, onSave }) => {
  const [title, setTitle] = useState(currentPortfolio.title);
  const [description, setDescription] = useState(currentPortfolio.description);
  const [fundValue, setFundValue] = useState(currentPortfolio.totalValue || 10000000);
  
  // Create state of active stocks: symbol -> weight % mapping
  const [activeWeights, setActiveWeights] = useState<Record<string, number>>(() => {
    const initialWeights: Record<string, number> = {};
    const count = currentPortfolio.stocks.length;
    currentPortfolio.stocks.forEach(stock => {
      // If stock already has a weight in state, preserve it, otherwise equalize
      initialWeights[stock.symbol] = stock.weight || Number((100 / (count || 1)).toFixed(2));
    });
    return initialWeights;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('All Sectors');

  // Compute active symbols set
  const activeSymbols = useMemo(() => new Set(Object.keys(activeWeights)), [activeWeights]);

  // Handle checking/unchecking stock
  const handleToggleStock = (symbol: string) => {
    setActiveWeights(prev => {
      const copy = { ...prev };
      if (symbol in copy) {
        delete copy[symbol];
      } else {
        // Find existing sum to see what weight is left, or default to 10%
        const currentSum = Object.values(copy).reduce((a, b) => a + b, 0);
        const remaining = Math.max(0, 100 - currentSum);
        copy[symbol] = remaining > 1 ? Number(remaining.toFixed(1)) : 5;
      }
      return copy;
    });
  };

  const setWeight = (symbol: string, value: number) => {
    const safeValue = Math.max(0, Math.min(100, Number(value)));
    setActiveWeights(prev => ({
      ...prev,
      [symbol]: Number(safeValue.toFixed(2))
    }));
  };

  const adjustWeight = (symbol: string, delta: number) => {
    setActiveWeights(prev => {
      const cur = prev[symbol] || 0;
      const target = Math.max(0, Math.min(100, cur + delta));
      return {
        ...prev,
        [symbol]: Number(target.toFixed(2))
      };
    });
  };

  // Instant Equalization tool
  const handleEqualize = () => {
    const count = activeSymbols.size;
    if (count === 0) return;
    const equalWeight = Number((100 / count).toFixed(2));
    
    // Distribute precisely ensuring absolute 100% sum
    const newWeights: Record<string, number> = {};
    const symbolsArr = Array.from(activeSymbols);
    let cumulative = 0;
    
    symbolsArr.forEach((sym, i) => {
      if (i === symbolsArr.length - 1) {
        // Dump remaining fractional weight into last element to hit exactly 100.0%
        newWeights[sym] = Number((100 - cumulative).toFixed(2));
      } else {
        newWeights[sym] = equalWeight;
        cumulative += equalWeight;
      }
    });

    setActiveWeights(newWeights);
  };

  // Compute weight totals
  const totalAllocatedWeight = useMemo(() => {
    const sum = Object.values(activeWeights).reduce((a, b) => a + b, 0);
    return Number(sum.toFixed(2));
  }, [activeWeights]);

  const isBalancePerfect = Math.abs(totalAllocatedWeight - 100) < 0.05;

  const handleSave = () => {
    if (activeSymbols.size === 0) {
      alert("Error: Portfolio must contain at least 1 active equity.");
      return;
    }

    // Save
    const selectedStocksList: PortfolioStock[] = allStocks
      .filter(stock => activeSymbols.has(stock.symbol))
      .map(stock => ({
        ...stock,
        weight: activeWeights[stock.symbol] || 0
      }));

    onSave({
      title,
      description,
      stocks: selectedStocksList,
      totalValue: fundValue
    });
  };

  // Sectors array
  const sectors = useMemo(() => {
    const set = new Set(allStocks.map(s => s.sector));
    return ['All Sectors', ...Array.from(set)];
  }, [allStocks]);

  // Filtered equities list for browser
  const filteredStocks = useMemo(() => {
    return allStocks.filter(stock => {
      const matchesSearch = stock.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            stock.symbol.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSector = selectedSector === 'All Sectors' || stock.sector === selectedSector;
      return matchesSearch && matchesSector;
    });
  }, [searchTerm, selectedSector, allStocks]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-slate-100">
      <div className="space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-900 pb-4 gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#10b981] font-bold uppercase">Workstation Parameter Matrix</span>
            <h1 className="text-2xl font-display font-extrabold text-white mt-1">Structure Configurator</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleEqualize}
              className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs font-semibold rounded hover:bg-slate-800 transition flex items-center cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
              Equipartite (Equalize)
            </button>
            <button
              onClick={handleSave}
              className={`px-5 py-2 text-xs font-mono font-bold rounded shadow-lg transition flex items-center cursor-pointer ${
                isBalancePerfect
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/20'
                  : 'bg-slate-800 text-slate-500 border border-slate-750 cursor-not-allowed'
              }`}
              disabled={!isBalancePerfect}
            >
              <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
              Commit Allocation
            </button>
          </div>
        </div>

        {/* Outer Split Pane Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: Metadata & active weights adjusting table (7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* General parameters Card */}
            <div className="p-6 bg-[#0b0f19] border border-slate-850 rounded-lg space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
                <FileText className="w-4 h-4 text-emerald-500" />
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Mandate & Sizing Parameters</h2>
              </div>
              
              <div>
                <label htmlFor="p-title" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Portfolio Mandate Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-600">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    id="p-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="block w-full bg-slate-950 border border-slate-850 rounded px-10 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans"
                    placeholder="e.g. Tactical Capital Alpha"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="p-value" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Virtual Capital Fund ($)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500 font-mono text-xs">
                      $
                    </div>
                    <input
                      type="number"
                      id="p-value"
                      value={fundValue}
                      onChange={(e) => setFundValue(Math.max(1000, Number(e.target.value)))}
                      className="block w-full bg-slate-950 border border-slate-805 rounded px-10 py-2 text-sm font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">Used to dynamically sized child share portfolios.</span>
                </div>
                
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">BALANCE SHEET AUDIT</label>
                  <div className={`p-2.5 rounded border font-mono text-xs flex items-center justify-between h-[38px] ${
                    isBalancePerfect 
                      ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400' 
                      : 'bg-amber-950/20 border-amber-800 text-amber-500'
                  }`}>
                    <span className="font-bold flex items-center">
                      <Scale className="w-3.5 h-3.5 mr-1.5" />
                      TOTAL WEIGHT: {totalAllocatedWeight}%
                    </span>
                    <span className="text-[10px] font-bold">
                      {isBalancePerfect ? 'AUDITED' : 'DISCREPANCY'}
                    </span>
                  </div>
                  {!isBalancePerfect && (
                    <span className="text-[10px] text-amber-500 mt-1 block flex items-start">
                      <AlertTriangle className="w-3 h-3 mr-1 mt-0.5 shrink-0" />
                      Allocations must sum to exactly 100% to commit (Current delta: {(100 - totalAllocatedWeight).toFixed(2)}%).
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="p-desc" className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">Investment Thesis Mandate Description</label>
                <textarea
                  id="p-desc"
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="block w-full bg-slate-950 border border-slate-850 rounded px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500 font-sans"
                  placeholder="Describe your mandate constraints and portfolio objective..."
                />
              </div>
            </div>

            {/* Active Weight Adjuster Ledger */}
            <div className="bg-[#0b0f19] border border-slate-850 rounded-lg p-6">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <Scale className="w-4 h-4 text-emerald-500" />
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Active Asset Allocations ({activeSymbols.size})</h2>
                </div>
                {activeSymbols.size > 0 && (
                  <button 
                    onClick={handleEqualize} 
                    className="text-[10px] font-mono text-emerald-400 hover:underline cursor-pointer"
                  >
                    Recalculate Equal Share
                  </button>
                )}
              </div>

              {activeSymbols.size === 0 ? (
                <div className="py-12 border border-dashed border-slate-800 rounded flex flex-col items-center justify-center text-slate-500">
                  <AlertTriangle className="w-8 h-8 mb-2 text-slate-600" />
                  <div className="text-xs font-mono font-bold tracking-wider uppercase">NO SECURITIES DIRECTED</div>
                  <div className="text-[10px] mt-1 text-center">Check checkbox of any listing in the catalog on the right to append.</div>
                </div>
              ) : (
                <div className="max-h-[50vh] overflow-y-auto pr-1 space-y-3">
                  {allStocks.filter(stock => activeSymbols.has(stock.symbol)).map(stock => {
                    const weight = activeWeights[stock.symbol] || 0;
                    return (
                      <div 
                        key={stock.symbol} 
                        className="p-3 bg-slate-950 border border-slate-900 rounded flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3 w-1/3">
                          <img 
                            src={stock.logoUrl} 
                            alt="" 
                            className="w-7 h-7 rounded-full bg-white p-0.5 object-contain" 
                          />
                          <div className="truncate">
                            <div className="font-mono font-bold text-white text-xs">{stock.symbol}</div>
                            <div className="text-[10px] text-slate-500 truncate" title={stock.name}>{stock.name}</div>
                          </div>
                        </div>

                        {/* Interactive Weight Slider Area */}
                        <div className="flex-grow mx-4 hidden sm:flex items-center space-x-3">
                          <input 
                            type="range" 
                            min="0" 
                            max="75" 
                            step="0.5"
                            value={weight} 
                            onChange={(e) => setWeight(stock.symbol, Number(e.target.value))}
                            className="w-full accent-emerald-500 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        {/* Weight Inputs and Quick Adjust Button Toggles */}
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 border border-slate-800 rounded bg-slate-900/60 p-0.5">
                            <button 
                              onClick={() => adjustWeight(stock.symbol, -1)}
                              className="p-1 hover:bg-slate-850 hover:text-white rounded text-slate-400 cursor-pointer"
                              title="Decrease 1%"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            
                            <input 
                              type="number" 
                              value={weight}
                              onChange={(e) => setWeight(stock.symbol, Number(e.target.value))}
                              className="bg-slate-950 text-slate-200 font-mono text-xs text-center w-12 border-0 focus:ring-1 focus:ring-emerald-500 rounded p-1"
                              min="0"
                              max="100"
                              step="0.1"
                            />
                            <span className="text-[11px] font-mono text-slate-500 pr-1">%</span>

                            <button 
                              onClick={() => adjustWeight(stock.symbol, 1)}
                              className="p-1 hover:bg-slate-850 hover:text-white rounded text-slate-400 cursor-pointer"
                              title="Increase 1%"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleToggleStock(stock.symbol)}
                            className="text-[10px] font-mono text-rose-500 hover:text-rose-400 font-bold px-2 py-1 bg-rose-950/10 border border-rose-950/30 rounded cursor-pointer"
                          >
                            DISCARD
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Master Stock Directory Browser (5 columns) */}
          <div className="lg:col-span-5 bg-[#0b0f19] border border-slate-850 rounded-lg p-6 space-y-4">
            
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
              <Building className="w-4 h-4 text-emerald-400" />
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">Equities Asset Directory</h2>
            </div>

            {/* Filters bar */}
            <div className="space-y-2.5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-500">
                  <Search className="w-3.5 h-3.5" />
                </div>
                <input
                  type="search"
                  placeholder="Filter by Symbol or Company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full bg-slate-950 border border-slate-855 rounded pl-8 py-1.5 text-xs font-mono text-slate-200 placeholder-slate-650 focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Sector selector buttons scrollbar */}
              <div className="flex space-x-1.5 overflow-x-auto pb-1.5">
                {sectors.map(sect => (
                  <button
                    key={sect}
                    onClick={() => setSelectedSector(sect)}
                    className={`whitespace-nowrap px-2 py-1 text-[10px] font-mono font-semibold rounded ${
                      selectedSector === sect
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-slate-950 text-slate-400 border border-slate-900 hover:text-slate-200'
                    }`}
                  >
                    {sect}
                  </button>
                ))}
              </div>
            </div>

            {/* Search list */}
            <div className="max-h-[55vh] overflow-y-auto pr-1 space-y-2">
              {filteredStocks.map(stock => {
                const isActive = activeSymbols.has(stock.symbol);
                return (
                  <div
                    key={stock.symbol}
                    onClick={() => handleToggleStock(stock.symbol)}
                    className={`flex items-center justify-between p-2.5 rounded border transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-[#10b981]/5 border-emerald-500/35 hover:bg-[#10b981]/10' 
                        : 'bg-slate-950/40 border-slate-900/80 hover:bg-slate-950 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3 w-3/4">
                      <div className="relative">
                        <img 
                          src={stock.logoUrl} 
                          alt="" 
                          className="w-8 h-8 rounded-full bg-white object-contain p-0.5 border border-slate-800" 
                        />
                        {isActive && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-slate-950"></span>
                        )}
                      </div>
                      <div className="truncate">
                        <div className="flex items-center space-x-1.5">
                          <span className="font-mono font-bold text-white text-xs">{stock.symbol}</span>
                          <span className="text-[8px] font-mono font-bold text-slate-500 bg-slate-900 px-1 rounded">{stock.exchange}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate max-w-[200px]" title={stock.name}>{stock.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <span className="text-[10px] font-mono text-slate-500 mr-2 capitalize truncate max-w-[100px] hidden sm:block">
                        {stock.sector.split(' ')[0]}
                      </span>
                      
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                        isActive ? 'bg-emerald-500 border-emerald-500' : 'border-slate-700 bg-slate-950'
                      }`}>
                        {isActive && (
                          <svg className="w-2.5 h-2.5 text-slate-950 font-extrabold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredStocks.length === 0 && (
                <div className="text-center py-12 text-xs font-mono text-slate-500">
                  NO EQUITIES MATCHING PATTERN FOUND.
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </main>
  );
};

export default PortfolioEditor;
