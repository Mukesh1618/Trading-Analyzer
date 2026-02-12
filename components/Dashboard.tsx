"use client";

import { useState, useMemo } from "react";
import { MetricCard } from "./ui/MetricCard";
import PnLChart from "./PnLChart";
import TimeAnalysis from "./TimeAnalysis";
import OrderTypeAnalysis from "./OrderTypeAnalysis";
import Filters from "./Filters";
import { useTrades } from "@/hooks/useTrades";
import { calculateMetrics, generateChartData, filterTrades, analyzeTimePerformance, analyzeOrderTypePerformance } from "@/lib/analytics";
import { FilterOptions } from "@/types";
import { DollarSign, TrendingUp, Clock, Target, RefreshCw } from "lucide-react";

export default function Dashboard() {
  const { trades: allTrades, loading, useMockData, refreshTrades } = useTrades();
  const [filters, setFilters] = useState<FilterOptions>({});
  
  const filteredTrades = useMemo(() => filterTrades(allTrades, filters), [allTrades, filters]);
  const metrics = useMemo(() => calculateMetrics(filteredTrades), [filteredTrades]);
  const chartData = useMemo(() => generateChartData(filteredTrades), [filteredTrades]);
  const timeData = useMemo(() => analyzeTimePerformance(filteredTrades), [filteredTrades]);
  const orderTypeData = useMemo(() => analyzeOrderTypePerformance(filteredTrades), [filteredTrades]);
  
  const symbols = useMemo(() => Array.from(new Set(allTrades.map(t => t.symbol))), [allTrades]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div />
        {!useMockData && (
          <button
            onClick={refreshTrades}
            disabled={loading}
            className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 hover:bg-card/80 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        )}
      </div>

      <Filters filters={filters} onFilterChange={setFilters} symbols={symbols} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total PnL"
          value={metrics.totalPnL}
          format="currency"
          icon={<DollarSign size={24} />}
        />
        <MetricCard
          title="Win Rate"
          value={metrics.winRate}
          format="percentage"
          icon={<Target size={24} />}
        />
        <MetricCard
          title="Total Trades"
          value={metrics.tradeCount}
          icon={<TrendingUp size={24} />}
        />
        <MetricCard
          title="Avg Duration"
          value={metrics.avgTradeDuration}
          format="duration"
          icon={<Clock size={24} />}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Volume" value={metrics.totalVolume} format="currency" />
        <MetricCard title="Total Fees" value={metrics.totalFees} format="currency" />
        <MetricCard title="Long/Short Ratio" value={metrics.longShortRatio.toFixed(2)} />
        <MetricCard title="Largest Gain" value={metrics.largestGain} format="currency" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricCard title="Largest Loss" value={metrics.largestLoss} format="currency" />
        <MetricCard title="Avg Win" value={metrics.avgWin} format="currency" />
        <MetricCard title="Avg Loss" value={metrics.avgLoss} format="currency" />
        <MetricCard 
          title="Profit Factor" 
          value={metrics.avgLoss !== 0 ? (metrics.avgWin / Math.abs(metrics.avgLoss)).toFixed(2) : "N/A"} 
        />
      </div>

      <PnLChart data={chartData} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TimeAnalysis data={timeData} />
        <OrderTypeAnalysis data={orderTypeData} />
      </div>
    </div>
  );
}
