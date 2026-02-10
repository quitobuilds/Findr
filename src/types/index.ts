export interface AppUser {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  twitterHandle?: string;
  verified?: boolean;
}

export interface ChainInfo {
  id: string;
  name: string;
  slug: string;
  chainId: number | null;
  icon: string | null;
  rpcUrl?: string | null;
  explorerUrl?: string | null;
}

export interface TokenListingForm {
  address: string;
  chainSlug: string;
  name: string;
  symbol: string;
  decimals: number;
  description?: string;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
  logoUrl?: string;
  pairAddress?: string;
  dexName?: string;
}

export interface TokenWithDetails {
  id: string;
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  description: string | null;
  website: string | null;
  twitter: string | null;
  telegram: string | null;
  discord: string | null;
  logoUrl: string | null;
  pairAddress: string | null;
  dexName: string | null;
  priceUsd: number | null;
  priceChange24h: number | null;
  volume24h: number | null;
  liquidity: number | null;
  marketCap: number | null;
  fdv: number | null;
  totalSupply: string | null;
  circulatingSupply: string | null;
  featured: boolean;
  verified: boolean;
  status: "ACTIVE" | "INACTIVE" | "RUGGED" | "MIGRATED";
  createdAt: string;
  updatedAt: string;
  chain: ChainInfo;
  listedBy: {
    id: string;
    name: string | null;
    twitterHandle: string | null;
    image: string | null;
    verified: boolean;
  };
  _count: {
    votes: number;
    comments: number;
  };
  rocketCount: number;
  skullCount: number;
  userVote?: "ROCKET" | "SKULL" | null;
}

export interface FeedFilters {
  chain?: string;
  sort?: "trending" | "newest" | "gainers" | "volume" | "marketcap";
  search?: string;
  page?: number;
  limit?: number;
}

export type TimeFrame = "5m" | "1h" | "6h" | "24h" | "7d" | "30d";
