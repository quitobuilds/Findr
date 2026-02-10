import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const chains = [
  { name: "Ethereum", slug: "ethereum", chainId: 1, icon: "/chains/ethereum.svg", explorerUrl: "https://etherscan.io" },
  { name: "BNB Chain", slug: "bsc", chainId: 56, icon: "/chains/bsc.svg", explorerUrl: "https://bscscan.com" },
  { name: "Base", slug: "base", chainId: 8453, icon: "/chains/base.svg", explorerUrl: "https://basescan.org" },
  { name: "Solana", slug: "solana", chainId: null, icon: "/chains/solana.svg", explorerUrl: "https://solscan.io" },
  { name: "Arbitrum", slug: "arbitrum", chainId: 42161, icon: "/chains/arbitrum.svg", explorerUrl: "https://arbiscan.io" },
  { name: "Polygon", slug: "polygon", chainId: 137, icon: "/chains/polygon.svg", explorerUrl: "https://polygonscan.com" },
  { name: "Avalanche", slug: "avalanche", chainId: 43114, icon: "/chains/avalanche.svg", explorerUrl: "https://snowtrace.io" },
  { name: "Optimism", slug: "optimism", chainId: 10, icon: "/chains/optimism.svg", explorerUrl: "https://optimistic.etherscan.io" },
  { name: "Tron", slug: "tron", chainId: null, icon: "/chains/tron.svg", explorerUrl: "https://tronscan.org" },
  { name: "Sui", slug: "sui", chainId: null, icon: "/chains/sui.svg", explorerUrl: "https://suivision.xyz" },
];

async function main() {
  console.log("Seeding chains...");

  for (const chain of chains) {
    await prisma.chain.upsert({
      where: { slug: chain.slug },
      update: chain,
      create: chain,
    });
    console.log(`  ✓ ${chain.name}`);
  }

  console.log("\nDone! Seeded", chains.length, "chains.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
