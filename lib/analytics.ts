import { Trade, PortfolioMetrics, ChartDataPoint, FilterOptions } from "@/types";
import { format, startOfDay } from "date-fns";

export function calculateMetrics(trades: Trade[]): PortfolioMetrics {
  if (trades.length === 0) {
    return {
      totalPnL: 0,
      totalVolume: 0,
      totalFees: 0,
      winRate: 0,
      tradeCount: 0,
      avgTradeDuration: 0,
      longShortRatio: 0,
      largestGain: 0,
      largestLoss: 0,
      avgWin: 0,
      avgLoss: 0,
    };
  }

  const totalPnL = trades.reduce((sum, t) => sum + t.pnl, 0);
  const totalVolume = trades.reduce((sum, t) => sum + t.size * t.entryPrice, 0);
  const totalFees = trades.reduce((sum, t) => sum + t.fees, 0);
  
  const winningTrades = trades.filter(t => t.pnl > 0);
  const losingTrades = trades.filter(t => t.pnl < 0);
  const winRate = (winningTrades.length / trades.length) * 100;
  
  const avgTradeDuration = trades.reduce((sum, t) => sum + t.duration, 0) / trades.length;
  
  const longTrades = trades.filter(t => t.side === "long").length;
  const shortTrades = trades.filter(t => t.side === "short").length;
  const longShortRatio = shortTrades > 0 ? longTrades / shortTrades : longTrades;
  
  const largestGain = Math.max(...trades.map(t => t.pnl), 0);
  const largestLoss = Math.min(...trades.map(t => t.pnl), 0);
  
  const avgWin = winningTrades.length > 0 
    ? winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length 
    : 0;
  const avgLoss = losingTrades.length > 0 
    ? losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length 
    : 0;

  return {
    totalPnL,
    totalVolume,
    totalFees,
    winRate,
    tradeCount: trades.length,
    avgTradeDuration,
    longShortRatio,
    largestGain,
    largestLoss,
    avgWin,
    avgLoss,
  };
}

export function generateChartData(trades: Trade[]): ChartDataPoint[] {
  const sortedTrades = [...trades].sort((a, b) => a.timestamp - b.timestamp);
  const dailyData = new Map<string, { pnl: number; cumulativePnL: number }>();
  
  let cumulativePnL = 0;
  let maxPnL = 0;
  
  sortedTrades.forEach(trade => {
    const date = format(startOfDay(trade.timestamp), "MMM dd");
    const existing = dailyData.get(date) || { pnl: 0, cumulativePnL: 0 };
    
    cumulativePnL += trade.pnl;
    maxPnL = Math.max(maxPnL, cumulativePnL);
    
    dailyData.set(date, {
      pnl: existing.pnl + trade.pnl,
      cumulativePnL,
    });
  });
  
  return Array.from(dailyData.entries()).map(([date, data]) => ({
    date,
    pnl: data.pnl,
    cumulativePnL: data.cumulativePnL,
    drawdown: maxPnL - data.cumulativePnL,
  }));
}

export function filterTrades(trades: Trade[], filters: FilterOptions): Trade[] {
  return trades.filter(trade => {
    if (filters.symbol && trade.symbol !== filters.symbol) return false;
    if (filters.side && filters.side !== "all" && trade.side !== filters.side) return false;
    if (filters.orderType && filters.orderType !== "all" && trade.orderType !== filters.orderType) return false;
    if (filters.dateRange) {
      const tradeDate = new Date(trade.timestamp);
      if (tradeDate < filters.dateRange.start || tradeDate > filters.dateRange.end) return false;
    }
    return true;
  });
}

export function analyzeTimePerformance(trades: Trade[]) {
  const hourlyPnL = new Array(24).fill(0);
  const hourlyCounts = new Array(24).fill(0);
  
  trades.forEach(trade => {
    const hour = new Date(trade.timestamp).getHours();
    hourlyPnL[hour] += trade.pnl;
    hourlyCounts[hour]++;
  });
  
  return hourlyPnL.map((pnl, hour) => ({
    hour: `${hour}:00`,
    avgPnL: hourlyCounts[hour] > 0 ? pnl / hourlyCounts[hour] : 0,
    trades: hourlyCounts[hour],
  }));
}

export function analyzeOrderTypePerformance(trades: Trade[]) {
  const orderTypes = ["market", "limit", "stop"] as const;
  
  return orderTypes.map(type => {
    const typeTrades = trades.filter(t => t.orderType === type);
    const totalPnL = typeTrades.reduce((sum, t) => sum + t.pnl, 0);
    const winRate = typeTrades.length > 0
      ? (typeTrades.filter(t => t.pnl > 0).length / typeTrades.length) * 100
      : 0;
    
    return {
      type,
      trades: typeTrades.length,
      totalPnL,
      winRate,
      avgPnL: typeTrades.length > 0 ? totalPnL / typeTrades.length : 0,
    };
  });
}
