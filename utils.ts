import type { Stock } from './types';

/**
 * Calculates a highly stable, deterministic daily drift and current price 
 * based on the stock's attributes, symbol, and local clock.
 * This guarantees the UI feels live and consistent (synchronized) across all components.
 */
export function getStockMarketData(stock: Stock) {
  const symbol = stock.symbol;
  const basePrice = stock.basePrice;
  
  // Create a pseudo-random seed using symbol characters
  let seed = 0;
  for (let i = 0; i < symbol.length; i++) {
    seed += symbol.charCodeAt(i) * (i + 1);
  }
  
  // Simulated day metrics (deterministic but feels dynamic)
  const isPositive = (seed % 3) !== 0; // 66% chance of positive or fluctuating
  const percentMagnitude = (seed % 25) / 10 + 0.1; // e.g. 0.1% to 2.6%
  const pctChange = isPositive ? percentMagnitude : -percentMagnitude;
  
  const currentPrice = Number((basePrice * (1 + pctChange / 100)).toFixed(2));
  const priceChange = Number((currentPrice - basePrice).toFixed(2));
  
  // Realistic daily high / low
  const variance = basePrice * 0.018; // 1.8% average daily variance
  const low = Number((currentPrice - (seed % 5 === 0 ? variance * 1.2 : variance * 0.5)).toFixed(2));
  const high = Number((currentPrice + (seed % 7 === 0 ? variance * 1.1 : variance * 0.6)).toFixed(2));
  
  // Simulated volume in millions of shares
  const volume = Number(((seed * 19) % 85 + 4.5).toFixed(2));
  
  return {
    currentPrice,
    priceChange,
    pctChange,
    high,
    low,
    volume: `${volume}M`,
    marketCap: getRandomMarketCap(seed),
  };
}

function getRandomMarketCap(seed: number): string {
  const cap = (seed * 11) % 2500 + 1500; // Over $150B-$2.5T
  if (cap >= 1000) {
    return `$${(cap / 1000).toFixed(2)}T`;
  }
  return `$${cap.toFixed(1)}B`;
}

/**
 * Formats values to crisp professional financial strings
 */
export const formatCurrency = (val: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(val);
};

export const formatPercent = (val: number): string => {
  return `${val > 0 ? '+' : ''}${val.toFixed(2)}%`;
};
