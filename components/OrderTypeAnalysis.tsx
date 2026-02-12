import { Card } from "./ui/Card";

interface OrderTypeData {
  type: string;
  trades: number;
  totalPnL: number;
  winRate: number;
  avgPnL: number;
}

interface OrderTypeAnalysisProps {
  data: OrderTypeData[];
}

export default function OrderTypeAnalysis({ data }: OrderTypeAnalysisProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Order Type Performance</h3>
      <div className="space-y-4">
        {data.map(item => (
          <div key={item.type} className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium uppercase">{item.type}</span>
              <span className={`font-bold ${item.totalPnL >= 0 ? "text-green-500" : "text-red-500"}`}>
                ${item.totalPnL.toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Trades</p>
                <p className="font-medium">{item.trades}</p>
              </div>
              <div>
                <p className="text-gray-400">Win Rate</p>
                <p className="font-medium">{item.winRate.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-gray-400">Avg PnL</p>
                <p className={`font-medium ${item.avgPnL >= 0 ? "text-green-500" : "text-red-500"}`}>
                  ${item.avgPnL.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
