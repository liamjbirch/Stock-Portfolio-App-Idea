import type { Stock } from '../types';

export const allStocks: Stock[] = [
  // NASDAQ (Technology & Growth)
  { 
    symbol: 'AAPL', 
    exchange: 'NASDAQ', 
    name: 'Apple Inc.', 
    logoUrl: 'https://logo.clearbit.com/apple.com',
    sector: 'Technology & Software',
    basePrice: 178.50,
    beta: 1.21,
    divYield: 0.55
  },
  { 
    symbol: 'MSFT', 
    exchange: 'NASDAQ', 
    name: 'Microsoft Corporation', 
    logoUrl: 'https://logo.clearbit.com/microsoft.com',
    sector: 'Technology & Software',
    basePrice: 415.20,
    beta: 1.15,
    divYield: 0.72
  },
  { 
    symbol: 'GOOGL', 
    exchange: 'NASDAQ', 
    name: 'Alphabet Inc.', 
    logoUrl: 'https://logo.clearbit.com/abc.xyz',
    sector: 'Technology & Software',
    basePrice: 168.30,
    beta: 1.05,
    divYield: 0.44
  },
  { 
    symbol: 'AMZN', 
    exchange: 'NASDAQ', 
    name: 'Amazon.com, Inc.', 
    logoUrl: 'https://logo.clearbit.com/amazon.com',
    sector: 'Consumer Discretionary',
    basePrice: 181.10,
    beta: 1.18,
    divYield: 0.00
  },
  { 
    symbol: 'NVDA', 
    exchange: 'NASDAQ', 
    name: 'NVIDIA Corporation', 
    logoUrl: 'https://logo.clearbit.com/nvidia.com',
    sector: 'Technology & Software',
    basePrice: 915.40,
    beta: 1.95,
    divYield: 0.02
  },
  { 
    symbol: 'TSLA', 
    exchange: 'NASDAQ', 
    name: 'Tesla, Inc.', 
    logoUrl: 'https://logo.clearbit.com/tesla.com',
    sector: 'Consumer Discretionary',
    basePrice: 175.60,
    beta: 1.48,
    divYield: 0.00
  },
  { 
    symbol: 'META', 
    exchange: 'NASDAQ', 
    name: 'Meta Platforms, Inc.', 
    logoUrl: 'https://logo.clearbit.com/meta.com',
    sector: 'Technology & Software',
    basePrice: 472.20,
    beta: 1.25,
    divYield: 0.42
  },
  { 
    symbol: 'AVGO', 
    exchange: 'NASDAQ', 
    name: 'Broadcom Inc.', 
    logoUrl: 'https://logo.clearbit.com/broadcom.com',
    sector: 'Technology & Software',
    basePrice: 1395.00,
    beta: 1.18,
    divYield: 1.51
  },
  { 
    symbol: 'PEP', 
    exchange: 'NASDAQ', 
    name: 'PepsiCo, Inc.', 
    logoUrl: 'https://logo.clearbit.com/pepsico.com',
    sector: 'Healthcare & Consumer Staples',
    basePrice: 173.80,
    beta: 0.54,
    divYield: 3.10
  },
  { 
    symbol: 'COST', 
    exchange: 'NASDAQ', 
    name: 'Costco Wholesale Corporation', 
    logoUrl: 'https://logo.clearbit.com/costco.com',
    sector: 'Consumer Discretionary',
    basePrice: 742.60,
    beta: 0.62,
    divYield: 0.70
  },
  { 
    symbol: 'NFLX', 
    exchange: 'NASDAQ', 
    name: 'Netflix, Inc.', 
    logoUrl: 'https://logo.clearbit.com/netflix.com',
    sector: 'Media & Entertainment',
    basePrice: 612.40,
    beta: 1.22,
    divYield: 0.00
  },
  { 
    symbol: 'ADBE', 
    exchange: 'NASDAQ', 
    name: 'Adobe Inc.', 
    logoUrl: 'https://logo.clearbit.com/adobe.com',
    sector: 'Technology & Software',
    basePrice: 489.15,
    beta: 1.14,
    divYield: 0.00
  },
  { 
    symbol: 'INTC', 
    exchange: 'NASDAQ', 
    name: 'Intel Corporation', 
    logoUrl: 'https://logo.clearbit.com/intel.com',
    sector: 'Technology & Software',
    basePrice: 29.80,
    beta: 1.11,
    divYield: 1.82
  },
  { 
    symbol: 'CMCSA', 
    exchange: 'NASDAQ', 
    name: 'Comcast Corporation', 
    logoUrl: 'https://logo.clearbit.com/comcast.com',
    sector: 'Media & Entertainment',
    basePrice: 41.50,
    beta: 0.95,
    divYield: 2.90
  },
  { 
    symbol: 'QCOM', 
    exchange: 'NASDAQ', 
    name: 'QUALCOMM Incorporated', 
    logoUrl: 'https://logo.clearbit.com/qualcomm.com',
    sector: 'Technology & Software',
    basePrice: 189.50,
    beta: 1.30,
    divYield: 1.95
  },
  
  // NYSE (Banks, Brands, Value)
  { 
    symbol: 'JPM', 
    exchange: 'NYSE', 
    name: 'JPMorgan Chase & Co.', 
    logoUrl: 'https://logo.clearbit.com/jpmorganchase.com',
    sector: 'Financial Services',
    basePrice: 195.40,
    beta: 1.12,
    divYield: 2.30
  },
  { 
    symbol: 'V', 
    exchange: 'NYSE', 
    name: 'Visa Inc.', 
    logoUrl: 'https://logo.clearbit.com/visa.com',
    sector: 'Financial Services',
    basePrice: 275.20,
    beta: 0.95,
    divYield: 0.78
  },
  { 
    symbol: 'BAC', 
    exchange: 'NYSE', 
    name: 'Bank of America Corporation', 
    logoUrl: 'https://logo.clearbit.com/bankofamerica.com',
    sector: 'Financial Services',
    basePrice: 38.20,
    beta: 1.37,
    divYield: 2.60
  },
  { 
    symbol: 'WMT', 
    exchange: 'NYSE', 
    name: 'Walmart Inc.', 
    logoUrl: 'https://logo.clearbit.com/walmart.com',
    sector: 'Consumer Discretionary',
    basePrice: 60.50,
    beta: 0.51,
    divYield: 1.35
  },
  { 
    symbol: 'DIS', 
    exchange: 'NYSE', 
    name: 'The Walt Disney Company', 
    logoUrl: 'https://logo.clearbit.com/thewaltdisneycompany.com',
    sector: 'Media & Entertainment',
    basePrice: 102.10,
    beta: 1.10,
    divYield: 0.60
  },
  { 
    symbol: 'PFE', 
    exchange: 'NYSE', 
    name: 'Pfizer Inc.', 
    logoUrl: 'https://logo.clearbit.com/pfizer.com',
    sector: 'Healthcare & Biotech',
    basePrice: 28.40,
    beta: 0.62,
    divYield: 5.90
  },
  { 
    symbol: 'JNJ', 
    exchange: 'NYSE', 
    name: 'Johnson & Johnson', 
    logoUrl: 'https://logo.clearbit.com/jnj.com',
    sector: 'Healthcare & Biotech',
    basePrice: 151.70,
    beta: 0.53,
    divYield: 3.15
  },
  { 
    symbol: 'XOM', 
    exchange: 'NYSE', 
    name: 'Exxon Mobil Corporation', 
    logoUrl: 'https://logo.clearbit.com/exxonmobil.com',
    sector: 'Energy & Infrastructure',
    basePrice: 118.20,
    beta: 1.05,
    divYield: 3.75
  },
  { 
    symbol: 'PG', 
    exchange: 'NYSE', 
    name: 'The Procter & Gamble Company', 
    logoUrl: 'https://logo.clearbit.com/pg.com',
    sector: 'Healthcare & Consumer Staples',
    basePrice: 161.90,
    beta: 0.44,
    divYield: 2.45
  },
  { 
    symbol: 'MA', 
    exchange: 'NYSE', 
    name: 'Mastercard Incorporated', 
    logoUrl: 'https://logo.clearbit.com/mastercard.com',
    sector: 'Financial Services',
    basePrice: 452.10,
    beta: 1.05,
    divYield: 0.58
  },
  { 
    symbol: 'HD', 
    exchange: 'NYSE', 
    name: 'The Home Depot, Inc.', 
    logoUrl: 'https://logo.clearbit.com/homedepot.com',
    sector: 'Consumer Discretionary',
    basePrice: 341.30,
    beta: 0.98,
    divYield: 2.25
  },
  { 
    symbol: 'CVX', 
    exchange: 'NYSE', 
    name: 'Chevron Corporation', 
    logoUrl: 'https://logo.clearbit.com/chevron.com',
    sector: 'Energy & Infrastructure',
    basePrice: 154.50,
    beta: 1.08,
    divYield: 4.20
  },
  { 
    symbol: 'KO', 
    exchange: 'NYSE', 
    name: 'The Coca-Cola Company', 
    logoUrl: 'https://logo.clearbit.com/coca-colacompany.com',
    sector: 'Healthcare & Consumer Staples',
    basePrice: 62.10,
    beta: 0.52,
    divYield: 3.05
  },
  { 
    symbol: 'UNH', 
    exchange: 'NYSE', 
    name: 'UnitedHealth Group Incorporated', 
    logoUrl: 'https://logo.clearbit.com/uhg.com',
    sector: 'Healthcare & Biotech',
    basePrice: 488.60,
    beta: 0.68,
    divYield: 1.88
  },
  { 
    symbol: 'MCD', 
    exchange: 'NYSE', 
    name: "McDonald's Corporation", 
    logoUrl: 'https://logo.clearbit.com/mcdonalds.com',
    sector: 'Consumer Discretionary',
    basePrice: 264.80,
    beta: 0.68,
    divYield: 2.15
  },
];
