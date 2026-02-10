"use client";

import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { formatUsd, formatPercent } from "@/lib/format";

interface SearchResult {
  id: string;
  name: string;
  symbol: string;
  address: string;
  logoUrl: string | null;
  priceUsd: number | null;
  priceChange24h: number | null;
  chain: { name: string; slug: string; icon: string };
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/tokens/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data);
        setIsOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  function handleSelect(result: SearchResult) {
    setQuery("");
    setIsOpen(false);
    router.push(`/token/${result.chain.slug}/${result.address}`);
  }

  return (
    <div ref={ref} className="relative w-full">
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          placeholder="Search tokens by name, symbol, or address..."
          className="w-full h-9 pl-9 pr-8 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              setResults([]);
              setIsOpen(false);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-bg-card border border-border rounded-lg shadow-xl overflow-hidden z-50">
          {results.map((result) => (
            <button
              key={result.id}
              onClick={() => handleSelect(result)}
              className="flex items-center gap-3 w-full px-4 py-3 hover:bg-bg-hover transition-colors text-left"
            >
              <div className="w-8 h-8 rounded-full bg-bg-hover flex items-center justify-center text-xs font-bold text-accent shrink-0">
                {result.symbol.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-text-primary truncate">
                    {result.name}
                  </span>
                  <span className="text-xs text-text-muted">{result.symbol}</span>
                </div>
                <span className="text-xs text-text-muted">{result.chain.name}</span>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm text-text-primary">{formatUsd(result.priceUsd)}</p>
                {result.priceChange24h != null && (
                  <p
                    className={`text-xs ${
                      result.priceChange24h >= 0 ? "text-green" : "text-red"
                    }`}
                  >
                    {formatPercent(result.priceChange24h)}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {isOpen && loading && (
        <div className="absolute top-full mt-2 w-full bg-bg-card border border-border rounded-lg shadow-xl p-4 z-50">
          <p className="text-sm text-text-muted text-center">Searching...</p>
        </div>
      )}
    </div>
  );
}
