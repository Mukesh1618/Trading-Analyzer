"use client";

import { useState, useMemo } from "react";
import { Card } from "./ui/Card";
import Filters from "./Filters";
import { useTrades } from "@/hooks/useTrades";
import { filterTrades } from "@/lib/analytics";
import { FilterOptions, Trade } from "@/types";
import { format } from "date-fns";

export default function TradeJournal() {
  const { trades: allTrades, loading, useMockData } = useTrades();
  const [filters, setFilters] = useState<FilterOptions>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [editingNote, setEditingNote] = useState<string | null>(null);
  
  const filteredTrades = useMemo(() => filterTrades(allTrades, filters), [allTrades, filters]);
  const symbols = useMemo(() => Array.from(new Set(allTrades.map(t => t.symbol))), [allTrades]);

  const handleSaveNote = async (tradeId: string, note: string) => {
    setNotes(prev => ({ ...prev, [tradeId]: note }));
    setEditingNote(null);
    
    // TODO: Persist to backend when wallet is connected
    // if (connected && publicKey) {
    //   await saveTradeNote(publicKey.toString(), tradeId, note);
    // }
  };

  return (
    <div className="space-y-6">
      <Filters filters={filters} onFilterChange={setFilters} symbols={symbols} />
      
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Trade History</h3>
          <span className="text-sm text-gray-400">{filteredTrades.length} trades</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-gray-400">
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Symbol</th>
                <th className="pb-3 pr-4">Side</th>
                <th className="pb-3 pr-4">Type</th>
                <th className="pb-3 pr-4">Entry</th>
                <th className="pb-3 pr-4">Exit</th>
                <th className="pb-3 pr-4">Size</th>
                <th className="pb-3 pr-4">PnL</th>
                <th className="pb-3 pr-4">Fees</th>
                <th className="pb-3">Notes</th>
              </tr>
            </thead>
            <tbody>
              {filteredTrades.map((trade) => (
                <tr key={trade.id} className="border-b border-border hover:bg-card/50">
                  <td className="py-3 pr-4 text-sm">
                    {format(trade.timestamp, "MMM dd, HH:mm")}
                  </td>
                  <td className="py-3 pr-4 font-medium">{trade.symbol}</td>
                  <td className="py-3 pr-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      trade.side === "long" 
                        ? "bg-green-500/20 text-green-500" 
                        : "bg-red-500/20 text-red-500"
                    }`}>
                      {trade.side.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-sm uppercase text-gray-400">{trade.orderType}</td>
                  <td className="py-3 pr-4 text-sm">${trade.entryPrice.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-sm">${trade.exitPrice.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-sm">{trade.size.toFixed(2)}</td>
                  <td className={`py-3 pr-4 font-medium ${
                    trade.pnl >= 0 ? "text-green-500" : "text-red-500"
                  }`}>
                    ${trade.pnl.toFixed(2)}
                  </td>
                  <td className="py-3 pr-4 text-sm text-gray-400">${trade.fees.toFixed(2)}</td>
                  <td className="py-3">
                    {editingNote === trade.id ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          defaultValue={notes[trade.id] || ""}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleSaveNote(trade.id, e.currentTarget.value);
                            }
                          }}
                          className="bg-background border border-border rounded px-2 py-1 text-sm w-40"
                          autoFocus
                        />
                        <button
                          onClick={() => setEditingNote(null)}
                          className="text-xs text-gray-400 hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setEditingNote(trade.id)}
                        className="text-sm text-gray-400 hover:text-primary"
                      >
                        {notes[trade.id] || "+ Add note"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
