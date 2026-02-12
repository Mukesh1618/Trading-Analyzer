"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "./ui/Card";

interface TimeAnalysisProps {
  data: Array<{ hour: string; avgPnL: number; trades: number }>;
}

export default function TimeAnalysis({ data }: TimeAnalysisProps) {
  return (
    <Card>
      <h3 className="text-lg font-semibold mb-4">Performance by Time of Day</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2A2E39" />
          <XAxis dataKey="hour" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: "#131722", 
              border: "1px solid #2A2E39",
              borderRadius: "8px"
            }}
            formatter={(value: number) => `$${value.toFixed(2)}`}
          />
          <Bar dataKey="avgPnL" fill="#14F195" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
