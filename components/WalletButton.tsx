"use client";

import { useState, useRef } from "react";
import { useWallet } from "@/contexts/WalletContext";
import { Wallet, LogOut } from "lucide-react";
import WalletModal from "./WalletModal";

export default function WalletButton() {
  const { publicKey, connected, connecting, disconnect, connectWallet, cancelConnection } = useWallet();
  const [showModal, setShowModal] = useState(false);
  const isConnectingRef = useRef(false);

  const shortenAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  const handleWalletSelect = async (walletName: string) => {
    isConnectingRef.current = true;
    setShowModal(false);
    try {
      await connectWallet(walletName);
    } catch (error) {
      console.error("Wallet connection error:", error);
    } finally {
      isConnectingRef.current = false;
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    // Only cancel if we're not in the process of connecting to a wallet
    if (connecting && !isConnectingRef.current) {
      cancelConnection();
    }
  };

  const wallets = [
    {
      name: "Phantom",
      icon: "👻",
      installed: typeof window !== "undefined" && !!(window as any).solana?.isPhantom,
      onClick: () => handleWalletSelect("phantom"),
    },
    {
      name: "Solflare",
      icon: "🔥",
      installed: typeof window !== "undefined" && !!(window as any).solflare,
      onClick: () => handleWalletSelect("solflare"),
    },
    {
      name: "Backpack",
      icon: "🎒",
      installed: typeof window !== "undefined" && !!(window as any).backpack,
      onClick: () => handleWalletSelect("backpack"),
    },
    {
      name: "Coinbase Wallet",
      icon: "💼",
      installed: typeof window !== "undefined" && !!(window as any).coinbaseSolana,
      onClick: () => handleWalletSelect("coinbase"),
    },
  ];

  if (connected && publicKey) {
    return (
      <button
        onClick={disconnect}
        className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 hover:bg-card/80 transition-colors"
      >
        <Wallet size={18} className="text-primary" />
        <span className="font-medium">{shortenAddress(publicKey.toString())}</span>
        <LogOut size={16} className="text-gray-400" />
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        disabled={connecting}
        className="flex items-center gap-2 bg-primary text-background font-medium rounded-lg px-6 py-2 hover:bg-primary/90 transition-colors disabled:opacity-50"
      >
        <Wallet size={18} />
        {connecting ? "Connecting..." : "Connect Wallet"}
      </button>

      <WalletModal 
        isOpen={showModal} 
        onClose={handleModalClose}
        wallets={wallets}
      />
    </>
  );
}
