export interface Stock {
  symbol: string;
  exchange: 'NASDAQ' | 'NYSE';
  name: string;
  logoUrl: string;
  sector: string;
  basePrice: number;
  beta: number;
  divYield: number;
}

export interface PortfolioStock extends Stock {
  weight: number; // Institutional allocation percentage (e.g. 10 for 10%)
}

export interface Portfolio {
  title: string;
  description: string;
  stocks: PortfolioStock[];
  totalValue: number; // Virtual allocation capital (e.g., $10,000,000)
}
