import { Connection, PublicKey, ParsedTransactionWithMeta } from "@solana/web3.js";
import { Trade } from "@/types";

// Deriverse program ID (placeholder - replace with actual program ID)
const DERIVERSE_PROGRAM_ID = new PublicKey("DERivXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX");

export async function fetchUserTrades(
  connection: Connection,
  walletAddress: PublicKey,
  limit: number = 100
): Promise<Trade[]> {
  try {
    const signatures = await connection.getSignaturesForAddress(walletAddress, { limit });
    
    const transactions = await connection.getParsedTransactions(
      signatures.map(sig => sig.signature),
      { maxSupportedTransactionVersion: 0 }
    );

    const trades: Trade[] = [];
    
    for (let i = 0; i < transactions.length; i++) {
      const tx = transactions[i];
      if (!tx || !tx.meta || tx.meta.err) continue;
      
      const trade = parseTransactionToTrade(tx, signatures[i].signature, i);
      if (trade) trades.push(trade);
    }
    
    return trades.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error("Error fetching trades:", error);
    return [];
  }
}

function parseTransactionToTrade(
  tx: ParsedTransactionWithMeta,
  signature: string,
  index: number
): Trade | null {
  try {
    // This is a simplified parser - you'll need to customize based on Deriverse's actual transaction structure
    const timestamp = (tx.blockTime || Date.now() / 1000) * 1000;
    
    // Parse instruction data to extract trade details
    const instructions = tx.transaction.message.instructions;
    
    // Look for Deriverse program instructions
    const deriverseIx = instructions.find((ix: any) => {
      return ix.programId?.toString() === DERIVERSE_PROGRAM_ID.toString();
    });
    
    if (!deriverseIx) return null;
    
    // Extract trade data from instruction (this is placeholder logic)
    // You'll need to decode the actual instruction data based on Deriverse's IDL
    const trade: Trade = {
      id: signature.slice(0, 16),
      timestamp,
      symbol: "SOL/USDC", // Parse from instruction data
      side: index % 2 === 0 ? "long" : "short", // Parse from instruction data
      entryPrice: 100, // Parse from instruction data
      exitPrice: 105, // Parse from instruction data
      size: 1, // Parse from instruction data
      pnl: 5, // Calculate from entry/exit
      fees: 0.1, // Parse from transaction fees
      duration: 3600000, // Calculate from entry/exit timestamps
      orderType: "market", // Parse from instruction data
    };
    
    return trade;
  } catch (error) {
    console.error("Error parsing transaction:", error);
    return null;
  }
}

export async function subscribeToNewTrades(
  connection: Connection,
  walletAddress: PublicKey,
  callback: (trade: Trade) => void
): Promise<number> {
  return connection.onLogs(
    walletAddress,
    (logs) => {
      // Parse logs for new trades
      console.log("New transaction:", logs);
      // Call callback with parsed trade
    },
    "confirmed"
  );
}
