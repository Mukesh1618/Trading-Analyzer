# Solana Integration Guide

## Overview

This directory contains the Solana blockchain integration for fetching real trading data from Deriverse.

## Files

### `wallet.ts`

- Handles wallet connection (Phantom, Solflare, etc.)
- Manages Solana RPC connection
- Provides wallet adapter interface

### `trades.ts`

- Fetches user transactions from Solana blockchain
- Parses Deriverse program instructions
- Converts on-chain data to Trade objects
- Supports real-time trade subscriptions

## Setup Instructions

### 1. Install Phantom Wallet

Users need a Solana wallet browser extension:

- [Phantom](https://phantom.app/)
- [Solflare](https://solflare.com/)
- [Backpack](https://backpack.app/)

### 2. Configure RPC Endpoint

Copy `.env.local.example` to `.env.local` and set your RPC endpoint:

```bash
NEXT_PUBLIC_SOLANA_RPC=https://api.mainnet-beta.solana.com
```

For better performance, use a dedicated RPC provider:

- [Alchemy](https://www.alchemy.com/solana)
- [Helius](https://helius.xyz/)
- [QuickNode](https://www.quicknode.com/)

### 3. Update Deriverse Program ID

Replace the placeholder in `trades.ts` with the actual Deriverse program ID:

```typescript
const DERIVERSE_PROGRAM_ID = new PublicKey("YOUR_ACTUAL_PROGRAM_ID");
```

### 4. Implement Transaction Parsing

The `parseTransactionToTrade()` function needs to be customized based on Deriverse's actual instruction format. You'll need:

1. **Get the Deriverse IDL** (Interface Definition Language)
2. **Decode instruction data** using the IDL
3. **Extract trade parameters**:
   - Symbol/market
   - Side (long/short)
   - Entry/exit prices
   - Position size
   - Order type
   - Timestamps

Example with Anchor:

```typescript
import { Program, AnchorProvider } from "@coral-xyz/anchor";
import { DeriverseIDL } from "./idl";

const program = new Program(DeriverseIDL, DERIVERSE_PROGRAM_ID, provider);

// Decode instruction
const decodedIx = program.coder.instruction.decode(instructionData);
```

### 5. Test with Devnet First

Before going to mainnet, test with devnet:

```typescript
const connection = new Connection("https://api.devnet.solana.com", "confirmed");
```

## Current Status

✅ Wallet connection infrastructure
✅ RPC connection setup
✅ Transaction fetching
⚠️ Transaction parsing (needs Deriverse-specific implementation)
⚠️ Real-time subscriptions (needs testing)

## Next Steps

1. Get Deriverse program ID and IDL
2. Implement proper instruction decoding
3. Test with real Deriverse transactions
4. Add error handling for edge cases
5. Implement caching for performance
6. Add WebSocket for real-time updates

## Resources

- [Solana Web3.js Docs](https://solana-labs.github.io/solana-web3.js/)
- [Anchor Framework](https://www.anchor-lang.com/)
- [Solana Cookbook](https://solanacookbook.com/)
