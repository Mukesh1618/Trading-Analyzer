"use client";

import { Connection, PublicKey } from "@solana/web3.js";

export interface WalletAdapter {
  publicKey: PublicKey | null;
  connected: boolean;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
}

export const SOLANA_RPC_ENDPOINT = process.env.NEXT_PUBLIC_SOLANA_RPC || "https://api.mainnet-beta.solana.com";

export function getConnection(): Connection {
  return new Connection(SOLANA_RPC_ENDPOINT, "confirmed");
}

export async function connectPhantomWallet(): Promise<WalletAdapter | null> {
  if (typeof window === "undefined") return null;
  
  const { solana } = window as any;
  
  if (!solana?.isPhantom) {
    alert("Please install Phantom wallet!");
    window.open("https://phantom.app/", "_blank");
    return null;
  }

  try {
    const response = await solana.connect();
    return {
      publicKey: new PublicKey(response.publicKey.toString()),
      connected: true,
      connect: async () => {
        await solana.connect();
      },
      disconnect: async () => {
        await solana.disconnect();
      },
    };
  } catch (err) {
    console.error("Wallet connection failed:", err);
    return null;
  }
}

export function getPhantomWallet(): any {
  if (typeof window === "undefined") return null;
  return (window as any).solana;
}
