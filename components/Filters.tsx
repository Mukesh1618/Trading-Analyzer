import { FilterOptions } from "@/types";

interface FiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  symbols: string[];
}

export default function Filters({ filters, onFilterChange, symbols }: FiltersProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Symbol</label>
          <select
            value={filters.symbol || "all"}
            onChange={(e) => onFilterChange({ 
              ...filters, 
              symbol: e.target.value === "all" ? undefined : e.target.value 
            })}
            className="w-full bg-background border border-border rounded px-3 py-2 text-white"
          >
            <option value="all">All Symbols</option>
            {symbols.map(symbol => (
              <option key={symbol} value={symbol}>{symbol}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Side</label>
          <select
            value={filters.side || "all"}
            onChange={(e) => onFilterChange({ 
              ...filters, 
              side: e.target.value as any
            })}
            className="w-full bg-background border border-border rounded px-3 py-2 text-white"
          >
            <option value="all">All Sides</option>
            <option value="long">Long</option>
            <option value="short">Short</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Order Type</label>
          <select
            value={filters.orderType || "all"}
            onChange={(e) => onFilterChange({ 
              ...filters, 
              orderType: e.target.value as any
            })}
            className="w-full bg-background border border-border rounded px-3 py-2 text-white"
          >
            <option value="all">All Types</option>
            <option value="market">Market</option>
            <option value="limit">Limit</option>
            <option value="stop">Stop</option>
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Date Range</label>
          <select
            onChange={(e) => {
              const days = parseInt(e.target.value);
              if (days === 0) {
                onFilterChange({ ...filters, dateRange: undefined });
              } else {
                const end = new Date();
                const start = new Date();
                start.setDate(start.getDate() - days);
                onFilterChange({ ...filters, dateRange: { start, end } });
              }
            }}
            className="w-full bg-background border border-border rounded px-3 py-2 text-white"
          >
            <option value="0">All Time</option>
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>
        </div>
      </div>
    </div>
  );
}
