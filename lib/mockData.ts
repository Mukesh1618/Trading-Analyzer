import { Trade } from "@/types";

const symbols = ["SOL/USDC", "BTC/USDC", "ETH/USDC", "BONK/USDC", "JUP/USDC"];
const orderTypes: ("market" | "limit" | "stop")[] = ["market", "limit", "stop"];

// Seeded random number generator for consistent results
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

export function generateMockTrades(count: number = 100): Trade[] {
  const trades: Trade[] = [];
  const now = Date.now();
  let seed = 12345; // Fixed seed for consistency
  
  for (let i = 0; i < count; i++) {
    const timestamp = now - (count - i) * 3600000 * seededRandom(seed++) * 24;
    const symbol = symbols[Math.floor(seededRandom(seed++) * symbols.length)];
    const side = seededRandom(seed++) > 0.5 ? "long" : "short";
    const entryPrice = 50 + seededRandom(seed++) * 200;
    const priceChange = (seededRandom(seed++) - 0.45) * entryPrice * 0.1;
    const exitPrice = entryPrice + priceChange;
    const size = seededRandom(seed++) * 10 + 1;
    const pnl = side === "long" 
      ? (exitPrice - entryPrice) * size 
      : (entryPrice - exitPrice) * size;
    const fees = size * entryPrice * 0.001;
    const duration = seededRandom(seed++) * 7200000;
    const orderType = orderTypes[Math.floor(seededRandom(seed++) * orderTypes.length)];
    
    trades.push({
      id: `trade-${i}`,
      timestamp,
      symbol,
      side,
      entryPrice,
      exitPrice,
      size,
      pnl: pnl - fees,
      fees,
      duration,
      orderType,
    });
  }
  
  return trades.sort((a, b) => b.timestamp - a.timestamp);
}
