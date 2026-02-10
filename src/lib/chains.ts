import type { ChainInfo } from "@/types";

export const SUPPORTED_CHAINS: ChainInfo[] = [
  {
    id: "ethereum",
    name: "Ethereum",
    slug: "ethereum",
    chainId: 1,
    icon: "/chains/ethereum.svg",
    explorerUrl: "https://etherscan.io",
  },
  {
    id: "bsc",
    name: "BNB Chain",
    slug: "bsc",
    chainId: 56,
    icon: "/chains/bsc.svg",
    explorerUrl: "https://bscscan.com",
  },
  {
    id: "base",
    name: "Base",
    slug: "base",
    chainId: 8453,
    icon: "/chains/base.svg",
    explorerUrl: "https://basescan.org",
  },
  {
    id: "solana",
    name: "Solana",
    slug: "solana",
    chainId: null,
    icon: "/chains/solana.svg",
    explorerUrl: "https://solscan.io",
  },
  {
    id: "arbitrum",
    name: "Arbitrum",
    slug: "arbitrum",
    chainId: 42161,
    icon: "/chains/arbitrum.svg",
    explorerUrl: "https://arbiscan.io",
  },
  {
    id: "polygon",
    name: "Polygon",
    slug: "polygon",
    chainId: 137,
    icon: "/chains/polygon.svg",
    explorerUrl: "https://polygonscan.com",
  },
  {
    id: "avalanche",
    name: "Avalanche",
    slug: "avalanche",
    chainId: 43114,
    icon: "/chains/avalanche.svg",
    explorerUrl: "https://snowtrace.io",
  },
  {
    id: "optimism",
    name: "Optimism",
    slug: "optimism",
    chainId: 10,
    icon: "/chains/optimism.svg",
    explorerUrl: "https://optimistic.etherscan.io",
  },
  {
    id: "tron",
    name: "Tron",
    slug: "tron",
    chainId: null,
    icon: "/chains/tron.svg",
    explorerUrl: "https://tronscan.org",
  },
  {
    id: "sui",
    name: "Sui",
    slug: "sui",
    chainId: null,
    icon: "/chains/sui.svg",
    explorerUrl: "https://suivision.xyz",
  },
];

export function getChainBySlug(slug: string): ChainInfo | undefined {
  return SUPPORTED_CHAINS.find((c) => c.slug === slug);
}

export function getChainById(id: string): ChainInfo | undefined {
  return SUPPORTED_CHAINS.find((c) => c.id === id);
}
