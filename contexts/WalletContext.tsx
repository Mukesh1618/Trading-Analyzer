"use client";

import { createContext, useContext, useState, useEffect, ReactNode, useRef } from "react";
import { PublicKey } from "@solana/web3.js";
import { connectPhantomWallet, getPhantomWallet } from "@/lib/solana/wallet";

interface WalletContextType {
  publicKey: PublicKey | null;
  connected: boolean;
  connecting: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  connectWallet: (walletName: string) => Promise<void>;
  cancelConnection: () => void;
}

const WalletContext = createContext<WalletContextType>({
  publicKey: null,
  connected: false,
  connecting: false,
  connect: async () => {},
  disconnect: async () => {},
  connectWallet: async () => {},
  cancelConnection: () => {},
});

export function WalletProvider({ children }: { children: ReactNode }) {
  const [publicKey, setPublicKey] = useState<PublicKey | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const connectionTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const wallet = getPhantomWallet();
    if (!wallet) return;

    if (wallet.isConnected && wallet.publicKey) {
      setPublicKey(new PublicKey(wallet.publicKey.toString()));
      setConnected(true);
    }

    const handleConnect = (publicKey: any) => {
      setPublicKey(new PublicKey(publicKey.toString()));
      setConnected(true);
      setConnecting(false);
      if (connectionTimeoutRef.current) {
        clearTimeout(connectionTimeoutRef.current);
      }
    };

    const handleDisconnect = () => {
      setPublicKey(null);
      setConnected(false);
      setConnecting(false);
    };

    if (wallet.on) {
      wallet.on("connect", handleConnect);
      wallet.on("disconnect", handleDisconnect);
    }

    return () => {
      if (wallet.off) {
        wallet.off("connect", handleConnect);
        wallet.off("disconnect", handleDisconnect);
      }
      if (connectionTimeoutRef.current) {
        clearTimeout(connectionTimeoutRef.current);
      }
    };
  }, []);

  const connect = async () => {
    setConnecting(true);
    try {
      const wallet = await connectPhantomWallet();
      if (wallet?.publicKey) {
        setPublicKey(wallet.publicKey);
        setConnected(true);
      }
    } catch (error) {
      console.error("Connection failed:", error);
    } finally {
      setConnecting(false);
    }
  };

  const disconnect = async () => {
    const wallet = getPhantomWallet();
    if (wallet) {
      await wallet.disconnect();
      setPublicKey(null);
      setConnected(false);
    }
  };

  const cancelConnection = () => {
    setConnecting(false);
    if (connectionTimeoutRef.current) {
      clearTimeout(connectionTimeoutRef.current);
    }
  };

  const connectWallet = async (walletName: string) => {
    setConnecting(true);
    
    // Set a timeout to reset connecting state if wallet popup is closed
    connectionTimeoutRef.current = setTimeout(() => {
      console.log("Connection timeout - resetting state");
      setConnecting(false);
    }, 15000); // 15 second timeout

    try {
      let wallet: any = null;
      
      switch (walletName.toLowerCase()) {
        case "phantom":
          wallet = (window as any).solana;
          break;
        case "solflare":
          wallet = (window as any).solflare;
          break;
        case "backpack":
          wallet = (window as any).backpack;
          break;
        case "coinbase":
          wallet = (window as any).coinbaseSolana;
          break;
      }

      if (!wallet) {
        alert(`Please install ${walletName} wallet!`);
        const urls: Record<string, string> = {
          phantom: "https://phantom.app/",
          solflare: "https://solflare.com/",
          backpack: "https://backpack.app/",
          coinbase: "https://www.coinbase.com/wallet",
        };
        window.open(urls[walletName.toLowerCase()], "_blank");
        setConnecting(false);
        if (connectionTimeoutRef.current) {
          clearTimeout(connectionTimeoutRef.current);
        }
        return;
      }

      const response = await wallet.connect();
      if (response?.publicKey) {
        setPublicKey(new PublicKey(response.publicKey.toString()));
        setConnected(true);
        setConnecting(false);
        if (connectionTimeoutRef.current) {
          clearTimeout(connectionTimeoutRef.current);
        }
      }
    } catch (error: any) {
      console.error("Connection failed:", error);
      setConnecting(false);
      if (connectionTimeoutRef.current) {
        clearTimeout(connectionTimeoutRef.current);
      }
    }
  };

  return (
    <WalletContext.Provider value={{ publicKey, connected, connecting, connect, disconnect, connectWallet, cancelConnection }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => useContext(WalletContext);
