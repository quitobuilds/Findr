"use client";

import { TokenRow, TokenRowSkeleton } from "./TokenRow";
import type { TokenWithDetails } from "@/types";

interface TokenTableProps {
  tokens: TokenWithDetails[];
  loading?: boolean;
  page: number;
}

export function TokenTable({ tokens, loading, page }: TokenTableProps) {
  if (loading) {
    return (
      <div className="bg-bg-secondary rounded-xl border border-border overflow-hidden">
        <TokenTableHeader />
        {Array.from({ length: 20 }).map((_, i) => (
          <TokenRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="bg-bg-secondary rounded-xl border border-border p-12 text-center">
        <p className="text-text-muted text-lg">No tokens found</p>
        <p className="text-text-muted text-sm mt-1">
          Try adjusting your filters or be the first to list a token!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-bg-secondary rounded-xl border border-border overflow-hidden overflow-x-auto">
      <TokenTableHeader />
      {tokens.map((token, i) => (
        <TokenRow key={token.id} token={token} rank={(page - 1) * 50 + i + 1} />
      ))}
    </div>
  );
}

function TokenTableHeader() {
  return (
    <div className="grid grid-cols-[40px_2fr_1fr_1fr_1fr_1fr_100px] gap-4 items-center px-4 py-2.5 text-xs font-medium text-text-muted uppercase tracking-wider bg-bg-card border-b border-border">
      <span className="text-center">#</span>
      <span>Token</span>
      <span className="text-right">Price</span>
      <span className="text-right">24h</span>
      <span className="text-right">Volume</span>
      <span className="text-right">Liquidity</span>
      <span className="text-right">Social</span>
    </div>
  );
}
