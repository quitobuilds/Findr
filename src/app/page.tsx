"use client";

import { useState, useEffect, useCallback } from "react";
import { ChainFilter } from "@/components/ui/ChainFilter";
import { SortTabs } from "@/components/ui/SortTabs";
import { TokenTable } from "@/components/token/TokenTable";
import { TokenCard } from "@/components/token/TokenCard";
import type { TokenWithDetails } from "@/types";
import { LayoutGrid, LayoutList, ChevronLeft, ChevronRight, Flame } from "lucide-react";

export default function HomePage() {
  const [tokens, setTokens] = useState<TokenWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [chain, setChain] = useState("all");
  const [sort, setSort] = useState("trending");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [view, setView] = useState<"table" | "grid">("table");

  const fetchTokens = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        chain,
        sort,
        page: page.toString(),
        limit: "50",
      });
      const res = await fetch(`/api/tokens?${params}`);
      const data = await res.json();
      setTokens(data.tokens || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch {
      setTokens([]);
    } finally {
      setLoading(false);
    }
  }, [chain, sort, page]);

  useEffect(() => {
    fetchTokens();
  }, [fetchTokens]);

  useEffect(() => {
    setPage(1);
  }, [chain, sort]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-6">
      {/* Hero */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Flame className="text-accent" size={28} />
          <h1 className="text-3xl font-bold text-text-primary">Discover Tokens</h1>
        </div>
        <p className="text-text-secondary">
          Community-driven token discovery across every chain. Verified by X, powered by the community.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4 mb-6">
        <ChainFilter selected={chain} onChange={setChain} />
        <div className="flex items-center justify-between gap-4">
          <SortTabs selected={sort} onChange={setSort} />
          <div className="flex items-center gap-1 bg-bg-card rounded-lg p-1 border border-border">
            <button
              onClick={() => setView("table")}
              className={`p-1.5 rounded-md transition-colors ${
                view === "table"
                  ? "bg-accent text-white"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              <LayoutList size={16} />
            </button>
            <button
              onClick={() => setView("grid")}
              className={`p-1.5 rounded-md transition-colors ${
                view === "grid"
                  ? "bg-accent text-white"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Token list */}
      {view === "table" ? (
        <TokenTable tokens={tokens} loading={loading} page={page} />
      ) : (
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="h-52 bg-bg-card border border-border rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : tokens.length === 0 ? (
            <div className="bg-bg-secondary rounded-xl border border-border p-12 text-center">
              <p className="text-text-muted text-lg">No tokens found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {tokens.map((token) => (
                <TokenCard key={token.id} token={token} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:bg-bg-hover disabled:opacity-50 transition-colors"
          >
            <ChevronLeft size={16} /> Prev
          </button>
          <span className="text-sm text-text-muted">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:bg-bg-hover disabled:opacity-50 transition-colors"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
