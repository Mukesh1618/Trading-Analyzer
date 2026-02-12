# Deriverse Analytics - Integration Guide

## ✅ What's Been Implemented

### 1. Solana Wallet Integration

- **Phantom Wallet Support**: Connect/disconnect functionality
- **Wallet Context**: React context for managing wallet state across the app
- **Auto-reconnect**: Remembers wallet connection on page reload
- **Visual Indicators**: Shows connection status and wallet address

### 2. Blockchain Data Fetching

- **Transaction Fetching**: Retrieves user transactions from Solana
- **Trade Parsing**: Framework for converting on-chain data to Trade objects
- **Real-time Updates**: Infrastructure for WebSocket subscriptions
- **Fallback to Mock Data**: Uses demo data when wallet not connected

### 3. API Routes

- **GET /api/trades**: Fetch trades for a wallet address
- **POST /api/notes**: Save trade annotations
- **GET /api/notes**: Retrieve saved notes
- **DELETE /api/notes**: Remove trade notes

### 4. Custom Hooks

- **useTrades**: Manages trade data loading and state
- **Auto-refresh**: Fetches new data when wallet connects
- **Loading States**: Proper loading and error handling

## 🔧 What Needs Customization

### 1. Deriverse Program ID

**File**: `lib/solana/trades.ts`

Replace the placeholder with your actual program ID:

```typescript
const DERIVERSE_PROGRAM_ID = new PublicKey("YOUR_ACTUAL_PROGRAM_ID_HERE");
```

### 2. Transaction Parsing Logic

**File**: `lib/solana/trades.ts` - `parseTransactionToTrade()` function

You need to implement the actual parsing based on Deriverse's instruction format:

```typescript
function parseTransactionToTrade(
  tx: ParsedTransactionWithMeta,
  signature: string,
  index: number,
): Trade | null {
  // 1. Find Deriverse program instructions
  // 2. Decode instruction data using Deriverse IDL
  // 3. Extract:
  //    - Market/symbol (e.g., "SOL/USDC")
  //    - Side (long/short)
  //    - Entry price
  //    - Exit price (for closed positions)
  //    - Position size
  //    - Order type (market/limit/stop)
  //    - Fees paid
  //    - Timestamps
  // Return parsed Trade object
}
```

### 3. Database Setup (Production)

**Current**: In-memory storage for notes (lost on restart)
**Needed**: Persistent database

Options:

- **PostgreSQL** with Prisma
- **MongoDB** with Mongoose
- **Supabase** (easiest)
- **PlanetScale** (MySQL)

Example with Prisma:

```prisma
model TradeNote {
  id        String   @id @default(cuid())
  wallet    String
  tradeId   String
  note      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([wallet, tradeId])
}
```

### 4. Environment Variables

**File**: Create `.env.local` from `.env.local.example`

```bash
# Required
NEXT_PUBLIC_SOLANA_RPC=https://api.mainnet-beta.solana.com

# Recommended (faster RPC)
NEXT_PUBLIC_SOLANA_RPC=https://solana-mainnet.g.alchemy.com/v2/YOUR_KEY

# Your program ID
NEXT_PUBLIC_DERIVERSE_PROGRAM_ID=YOUR_PROGRAM_ID
```

## 📋 Step-by-Step Integration

### Step 1: Get Deriverse Details

Contact Deriverse team for:

- Program ID (on-chain address)
- IDL (Interface Definition Language) file
- Example transactions
- Documentation on instruction formats

### Step 2: Test with Devnet

```typescript
// In lib/solana/wallet.ts
export const SOLANA_RPC_ENDPOINT = "https://api.devnet.solana.com";
```

### Step 3: Implement Parsing

1. Install Anchor if Deriverse uses it:

```bash
npm install @coral-xyz/anchor
```

2. Add IDL file to `lib/solana/idl.ts`

3. Update `parseTransactionToTrade()` with real logic

### Step 4: Test with Real Wallet

1. Install Phantom wallet extension
2. Switch to devnet in Phantom
3. Get devnet SOL from faucet
4. Make test trades on Deriverse devnet
5. Connect wallet in the app
6. Verify trades appear correctly

### Step 5: Add Database

1. Choose database provider
2. Set up schema for trade notes
3. Update API routes to use database
4. Add authentication/authorization

### Step 6: Deploy

1. Deploy to Vercel/Netlify
2. Set environment variables
3. Test on mainnet
4. Monitor for errors

## 🚀 Quick Start for Testing

Right now, the app works in demo mode:

1. **Without Wallet**: Shows mock data
2. **With Wallet Connected**: Attempts to fetch real data, falls back to mock if none found

To test wallet connection:

```bash
# Make sure dev server is running
npm run dev

# Open http://localhost:3000
# Click "Connect Wallet"
# Approve connection in Phantom
```

## 📚 Resources

- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/)
- [Anchor Framework](https://www.anchor-lang.com/)
- [Phantom Wallet Docs](https://docs.phantom.app/)
- [Solana Cookbook](https://solanacookbook.com/)

## 🐛 Troubleshooting

**Wallet won't connect**

- Check if Phantom is installed
- Try refreshing the page
- Check browser console for errors

**No trades showing**

- Verify wallet has Deriverse trades
- Check RPC endpoint is working
- Look at browser console for parsing errors

**Notes not saving**

- Currently in-memory only
- Will be lost on server restart
- Implement database for persistence

## 📞 Support

For Deriverse-specific integration questions:

1. Check Deriverse documentation
2. Contact Deriverse developer support
3. Review example transactions on Solana Explorer
