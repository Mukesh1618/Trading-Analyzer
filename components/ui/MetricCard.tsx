import { Card } from "./Card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  format?: "currency" | "percentage" | "number" | "duration";
}

export function MetricCard({ title, value, change, icon, format = "number" }: MetricCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === "string") return val;
    
    switch (format) {
      case "currency":
        return `$${val.toFixed(2)}`;
      case "percentage":
        return `${val.toFixed(2)}%`;
      case "duration":
        const hours = Math.floor(val / 3600000);
        const minutes = Math.floor((val % 3600000) / 60000);
        return `${hours}h ${minutes}m`;
      default:
        return val.toLocaleString();
    }
  };

  const isPositive = typeof value === "number" ? value >= 0 : true;

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${
            format === "currency" 
              ? isPositive ? "text-green-500" : "text-red-500"
              : "text-white"
          }`}>
            {formatValue(value)}
          </p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              change >= 0 ? "text-green-500" : "text-red-500"
            }`}>
              {change >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{Math.abs(change).toFixed(2)}%</span>
            </div>
          )}
        </div>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
    </Card>
  );
}
