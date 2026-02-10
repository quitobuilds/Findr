"use client";

import Link from "next/link";
import { formatUsd, formatPercent, compactNumber, timeAgo } from "@/lib/format";
import { Rocket, Skull, MessageCircle } from "lucide-react";
import type { TokenWithDetails } from "@/types";

interface TokenCardProps {
  token: TokenWithDetails;
}

export function TokenCard({ token }: TokenCardProps) {
  const isPositive = (token.priceChange24h ?? 0) >= 0;

  return (
    <Link
      href={`/token/${token.chain.slug}/${token.address}`}
      className="block bg-bg-card border border-border rounded-xl p-4 hover:bg-bg-hover hover:border-accent/30 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-bg-hover flex items-center justify-center text-sm font-bold text-accent border border-border">
            {token.symbol.slice(0, 2)}
          </div>
          <div>
            <h3 className="font-medium text-text-primary">{token.name}</h3>
            <p className="text-xs text-text-muted">
              {token.symbol} &middot; {token.chain.name}
            </p>
          </div>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-green/10 text-green"
              : "bg-red/10 text-red"
          }`}
        >
          {formatPercent(token.priceChange24h)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <p className="text-xs text-text-muted">Price</p>
          <p className="text-sm text-text-primary font-medium">
            {formatUsd(token.priceUsd)}
          </p>
        </div>
        <div>
          <p className="text-xs text-text-muted">Volume 24h</p>
          <p className="text-sm text-text-primary">
            {token.volume24h ? `$${compactNumber(token.volume24h)}` : "--"}
          </p>
        </div>
        <div>
          <p className="text-xs text-text-muted">Liquidity</p>
          <p className="text-sm text-text-primary">
            {token.liquidity ? `$${compactNumber(token.liquidity)}` : "--"}
          </p>
        </div>
        <div>
          <p className="text-xs text-text-muted">Market Cap</p>
          <p className="text-sm text-text-primary">
            {token.marketCap ? `$${compactNumber(token.marketCap)}` : "--"}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-3 text-xs text-text-muted">
          <span className="flex items-center gap-1 text-green">
            <Rocket size={12} /> {token.rocketCount}
          </span>
          <span className="flex items-center gap-1 text-red">
            <Skull size={12} /> {token.skullCount}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle size={12} /> {token._count.comments}
          </span>
        </div>
        <span className="text-xs text-text-muted">{timeAgo(token.createdAt)}</span>
      </div>
    </Link>
  );
}
