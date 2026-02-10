"use client";

import Link from "next/link";
import { formatUsd, formatPercent, compactNumber, timeAgo, shortenAddress } from "@/lib/format";
import { Rocket, Skull, MessageCircle } from "lucide-react";
import type { TokenWithDetails } from "@/types";

interface TokenRowProps {
  token: TokenWithDetails;
  rank: number;
}

export function TokenRow({ token, rank }: TokenRowProps) {
  const isPositive = (token.priceChange24h ?? 0) >= 0;

  return (
    <Link
      href={`/token/${token.chain.slug}/${token.address}`}
      className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_1fr_100px] gap-4 items-center px-4 py-3 hover:bg-bg-hover transition-colors border-b border-border/50 text-sm"
    >
      {/* Rank */}
      <span className="text-text-muted text-center">{rank}</span>

      {/* Token info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-full bg-bg-hover flex items-center justify-center text-xs font-bold text-accent shrink-0 border border-border">
          {token.symbol.slice(0, 2)}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-text-primary truncate">{token.name}</span>
            <span className="text-text-muted text-xs">{token.symbol}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <span className="px-1.5 py-0.5 rounded bg-bg-card border border-border">
              {token.chain.name}
            </span>
            <span>{shortenAddress(token.address)}</span>
            <span>{timeAgo(token.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="text-right">
        <span className="text-text-primary">{formatUsd(token.priceUsd)}</span>
      </div>

      {/* 24h Change */}
      <div className="text-right">
        <span className={isPositive ? "text-green" : "text-red"}>
          {formatPercent(token.priceChange24h)}
        </span>
      </div>

      {/* Volume */}
      <div className="text-right text-text-secondary">
        {token.volume24h ? `$${compactNumber(token.volume24h)}` : "--"}
      </div>

      {/* Liquidity */}
      <div className="text-right text-text-secondary">
        {token.liquidity ? `$${compactNumber(token.liquidity)}` : "--"}
      </div>

      {/* Social */}
      <div className="flex items-center justify-end gap-3 text-xs text-text-muted">
        <span className="flex items-center gap-1 text-green">
          <Rocket size={12} />
          {token.rocketCount}
        </span>
        <span className="flex items-center gap-1 text-red">
          <Skull size={12} />
          {token.skullCount}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle size={12} />
          {token._count.comments}
        </span>
      </div>
    </Link>
  );
}

export function TokenRowSkeleton() {
  return (
    <div className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_1fr_100px] gap-4 items-center px-4 py-3 border-b border-border/50">
      <div className="h-4 w-6 bg-bg-hover rounded animate-pulse mx-auto" />
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-bg-hover animate-pulse" />
        <div className="space-y-1.5">
          <div className="h-4 w-24 bg-bg-hover rounded animate-pulse" />
          <div className="h-3 w-32 bg-bg-hover rounded animate-pulse" />
        </div>
      </div>
      <div className="h-4 w-16 bg-bg-hover rounded animate-pulse ml-auto" />
      <div className="h-4 w-14 bg-bg-hover rounded animate-pulse ml-auto" />
      <div className="h-4 w-16 bg-bg-hover rounded animate-pulse ml-auto" />
      <div className="h-4 w-16 bg-bg-hover rounded animate-pulse ml-auto" />
      <div className="h-4 w-16 bg-bg-hover rounded animate-pulse ml-auto" />
    </div>
  );
}
