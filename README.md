# Findr

The next generation token discovery platform — like DexScreener, but social-first.

Findr lets anyone list tokens for free on any chain after verifying their identity through X (Twitter). The community drives discovery through voting, commenting, and social signals rather than paid promotions.

## How It Works

### For Listers
1. **Connect X** — Sign in with your Twitter/X account
2. **Get Verified** — Your account is automatically checked (5+ followers, 30+ days old) to filter bots
3. **List Any Token** — Submit a contract address on any supported chain with token details
4. **Done** — Your token is live and discoverable immediately

### For Traders / Discoverers
- **Browse the feed** — Tokens sorted by trending, newest, top gainers, volume, or market cap
- **Filter by chain** — Ethereum, Solana, Base, BSC, Arbitrum, Polygon, Avalanche, Optimism, Tron, Sui
- **Search** — Find tokens by name, symbol, or contract address
- **Vote** — Rocket (bullish) or Skull (bearish) on any token
- **Comment** — Share alpha, warnings, or analysis on token pages
- **Switch views** — Table view for data-dense scanning, card grid for visual browsing

## Supported Chains

| Chain | Chain ID |
|-------|----------|
| Ethereum | 1 |
| BNB Chain | 56 |
| Base | 8453 |
| Solana | — |
| Arbitrum | 42161 |
| Polygon | 137 |
| Avalanche | 43114 |
| Optimism | 10 |
| Tron | — |
| Sui | — |

Adding new chains requires only adding an entry to `src/lib/chains.ts` and running the seed script.

## Tech Stack

- **Framework**: Next.js 16 (App Router, React 19)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL via Prisma ORM v7
- **Auth**: NextAuth.js v5 with Twitter/X OAuth 2.0
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # NextAuth route handler
│   │   ├── chains/               # GET supported chains
│   │   ├── tokens/               # GET list, POST create token
│   │   ├── tokens/[id]/          # GET detail, POST vote/comment
│   │   ├── tokens/search/        # GET quick search
│   │   └── user/tokens/          # GET user's listed tokens
│   ├── list/                     # Token listing form (3-step wizard)
│   ├── profile/                  # User profile + their listings
│   ├── token/[chain]/[address]/  # Token detail page
│   ├── layout.tsx                # Root layout with header
│   ├── page.tsx                  # Main discovery feed
│   └── not-found.tsx             # 404 page
├── components/
│   ├── auth/                     # SessionProvider, SignInButton
│   ├── layout/                   # Header with search + nav
│   ├── token/                    # TokenTable, TokenCard, TokenRow,
│   │                             # VoteButtons, CommentSection, ListTokenForm
│   └── ui/                       # SearchBar, ChainFilter, SortTabs
├── lib/
│   ├── auth.ts                   # NextAuth config with Twitter provider
│   ├── chains.ts                 # Supported chain definitions
│   ├── format.ts                 # USD, percent, compact number formatters
│   └── prisma.ts                 # Prisma client singleton
└── types/
    └── index.ts                  # Shared TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Twitter/X Developer App (OAuth 2.0 credentials)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Fill in your `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/findr"
AUTH_SECRET="generate-with: npx auth secret"
AUTH_TWITTER_ID="your-twitter-client-id"
AUTH_TWITTER_SECRET="your-twitter-client-secret"
```

### 3. Set up the database

```bash
npx prisma db push
```

### 4. Seed the chains

```bash
npx tsx prisma/seed.ts
```

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Twitter/X App Setup

1. Go to [developer.twitter.com](https://developer.twitter.com)
2. Create a new project and app
3. Enable OAuth 2.0
4. Set callback URL to `http://localhost:3000/api/auth/callback/twitter`
5. Request these scopes: `tweet.read`, `users.read`
6. Copy Client ID and Client Secret to your `.env`

## Bot Prevention

When a user signs in with X, Findr checks:

- **Follower count** — Must have at least 5 followers
- **Account age** — Must be at least 30 days old

Accounts that don't pass are marked as "unverified" and cannot list tokens. They can still browse, search, vote, and comment.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tokens` | List tokens (query: chain, sort, search, page, limit) |
| `POST` | `/api/tokens` | Create a token listing (auth required, verified only) |
| `GET` | `/api/tokens/[id]` | Get token details with votes + comments |
| `POST` | `/api/tokens/[id]` | Vote or comment on a token (auth required) |
| `GET` | `/api/tokens/search` | Quick search by name/symbol/address |
| `GET` | `/api/chains` | List all supported chains |
| `GET` | `/api/user/tokens` | Get current user's listed tokens |

## Database Schema

Core models:

- **User** — Linked to X account, tracks verification status
- **Chain** — Supported blockchain networks
- **Token** — Listed tokens with on-chain data, social links, market data
- **Vote** — Rocket (bullish) or Skull (bearish), one per user per token
- **Comment** — User comments on token pages

## Extending

### Adding a new chain

1. Add the chain config to `src/lib/chains.ts`
2. Add the chain to `prisma/seed.ts`
3. Run `npx tsx prisma/seed.ts`

### Integrating live price data

The schema supports `priceUsd`, `priceChange24h`, `volume24h`, `liquidity`, `marketCap`, and `fdv` fields. Connect a background job or API integration (DexScreener API, GeckoTerminal, Birdeye, etc.) to update these values.

### Adding chart data

The token detail page includes a chart placeholder ready for integration with charting libraries (lightweight-charts, recharts) and data providers.

## Deployment

Works on any platform that supports Next.js:

- **Vercel** — `vercel deploy`
- **Railway** — Connect repo, set env vars
- **Docker** — Build with `next build && next start`

Ensure `DATABASE_URL` and auth secrets are set in your production environment.

## License

ISC
