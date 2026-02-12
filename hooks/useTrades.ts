"use client";

import { useState, useEffect } from "react";
import { useWallet } from "@/contexts/WalletContext";
import { Trade } from "@/types";
import { getConnection } from "@/lib/solana/wallet";
import { fetchUserTrades } from "@/lib/solana/trades";
import { generateMockTrades } from "@/lib/mockData";

export function useTrades() {
  const { publicKey, connected } = useWallet();
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useMockData, setUseMockData] = useState(true);

  useEffect(() => {
    async function loadTrades() {
      if (!connected || !publicKey) {
        // Use mock data when wallet not connected
        setTrades(generateMockTrades(150));
        setUseMockData(true);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const connection = getConnection();
        const fetchedTrades = await fetchUserTrades(connection, publicKey, 200);
        
        if (fetchedTrades.length === 0) {
          // Fallback to mock data if no trades found
          setTrades(generateMockTrades(150));
          setUseMockData(true);
        } else {
          setTrades(fetchedTrades);
          setUseMockData(false);
        }
      } catch (err) {
        console.error("Error loading trades:", err);
        setError("Failed to load trades from blockchain");
        // Fallback to mock data on error
        setTrades(generateMockTrades(150));
        setUseMockData(true);
      } finally {
        setLoading(false);
      }
    }

    loadTrades();
  }, [publicKey, connected]);

  const refreshTrades = async () => {
    if (!connected || !publicKey) return;
    
    setLoading(true);
    try {
      const connection = getConnection();
      const fetchedTrades = await fetchUserTrades(connection, publicKey, 200);
      setTrades(fetchedTrades);
      setUseMockData(false);
    } catch (err) {
      setError("Failed to refresh trades");
    } finally {
      setLoading(false);
    }
  };

  return { trades, loading, error, useMockData, refreshTrades };
}
