export interface Trade {
  id: string;
  timestamp: number;
  symbol: string;
  side: "long" | "short";
  entryPrice: number;
  exitPrice: number;
  size: number;
  pnl: number;
  fees: number;
  duration: number;
  orderType: "market" | "limit" | "stop";
  notes?: string;
}

export interface PortfolioMetrics {
  totalPnL: number;
  totalVolume: number;
  totalFees: number;
  winRate: number;
  tradeCount: number;
  avgTradeDuration: number;
  longShortRatio: number;
  largestGain: number;
  largestLoss: number;
  avgWin: number;
  avgLoss: number;
}

export interface ChartDataPoint {
  date: string;
  pnl: number;
  cumulativePnL: number;
  drawdown: number;
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface FilterOptions {
  symbol?: string;
  dateRange?: DateRange;
  side?: "long" | "short" | "all";
  orderType?: "market" | "limit" | "stop" | "all";
}
