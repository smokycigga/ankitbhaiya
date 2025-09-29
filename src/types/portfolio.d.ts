export type Trade = {
  symbol: string;      // e.g. AAPL
  shares: number;      // +buy, -sell
  price: number;       // trade price
  date: string;        // YYYY-MM-DD
};

export type Holding = {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  value: number;
  unrealized: number;
  sector: string;
};

export type PortfolioMetrics = {
  totalValue: number;
  topPerformer?: string;
  worstPerformer?: string;
  uniqueSymbols: number;
};

export type DateRange = {
  from?: string;   // YYYY-MM-DD
  to?: string;     // YYYY-MM-DD
};
