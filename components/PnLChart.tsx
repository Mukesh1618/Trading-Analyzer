"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, ComposedChart } from "recharts";
import { Card } from "./ui/Card";
import { ChartDataPoint } from "@/types";

interface PnLChartProps {
  data: ChartDataPoint[];
}

export default function PnLChart({ data }: PnLChartProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Cumulative PnL & Drawdown</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2E39" />
          <XAxis dataKey="date" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "#131722", 
              border: "1px solid #2A2E39",
              borderRadius: "8px"
            }}
            formatter={(value: number) => `$${value.toFixed(2)}`}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="cumulativePnL" 
            stroke="#14F195" 
            strokeWidth={2}
            name="Cumulative PnL"
            dot={false}
          />
          <Area
            type="monotone"
            dataKey="drawdown"
            fill="#EF4444"
            stroke="#EF4444"
            fillOpacity={0.3}
            name="Drawdown"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  );
}
