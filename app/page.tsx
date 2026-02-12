"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import TradeJournal from "@/components/TradeJournal";
import { Tabs } from "@/components/ui/Tabs";
import WalletButton from "@/components/WalletButton";
import { useWallet } from "@/contexts/WalletContext";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { connected } = useWallet();

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto">
        <header className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <span className="text-primary">∞</span>
                <span className="text-white">Trading Analytics</span>
              </h1>
              <p className="text-gray-400">Comprehensive trading analytics and portfolio management</p>
            </div>
            <WalletButton />
          </div>
          {!connected && (
            <div className="bg-card border border-primary/30 rounded-lg p-4 mt-4">
              <p className="text-sm text-gray-300">
                <span className="text-primary font-medium">Demo Mode:</span> Connect your wallet to view your actual trading data
              </p>
            </div>
          )}
        </header>

        <Tabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-6">
          {activeTab === "dashboard" && <Dashboard />}
          {activeTab === "journal" && <TradeJournal />}
        </div>
      </div>
    </main>
  );
}
