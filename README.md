# Deriverse Analytics Dashboard

A comprehensive trading analytics solution for Deriverse - featuring portfolio analysis, trading journal, and performance metrics with Solana blockchain integration.

## Features

### Dashboard

- **Total PnL Tracking** - Real-time profit/loss with visual indicators
- **Performance Metrics** - Win rate, trade count, volume, fees
- **Long/Short Analysis** - Directional bias tracking
- **Risk Management** - Largest gain/loss, average win/loss
- **Historical Charts** - Cumulative PnL with drawdown visualization
- **Time Analysis** - Performance by hour of day
- **Order Type Analysis** - Compare market, limit, and stop orders

### Trading Journal

- **Complete Trade History** - All trades with full details
- **Annotation System** - Add notes to individual trades
- **Advanced Filtering** - By symbol, side, order type, date range
- **Fee Tracking** - Individual and cumulative fees

### Solana Integration

- **Wallet Connection** - Phantom, Solflare, Backpack support
- **On-chain Data** - Fetch real trades from Deriverse smart contracts
- **Real-time Updates** - Live trade monitoring
- **Secure** - Non-custodial, client-side only

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Solana wallet (Phantom recommended)
- Deriverse trading account (for real data)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Edit .env.local with your settings
# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Integration Guide

See [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) for detailed instructions on:

- Connecting to Deriverse smart contracts
- Parsing on-chain transaction data
- Setting up a database for persistence
- Deploying to production

See [lib/solana/README.md](./lib/solana/README.md) for Solana-specific implementation details.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Solana Web3.js** - Blockchain integration
- **date-fns** - Date utilities

## Current Status

✅ Complete UI/UX with all analytics features
✅ Wallet connection infrastructure
✅ Transaction fetching from Solana
✅ API routes for backend operations
✅ Mock data for demo purposes
⚠️ Transaction parsing needs Deriverse-specific implementation
⚠️ Database setup needed for production

## License

MIT
