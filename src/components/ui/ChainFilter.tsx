"use client";

import { SUPPORTED_CHAINS } from "@/lib/chains";

interface ChainFilterProps {
  selected: string;
  onChange: (chain: string) => void;
}

export function ChainFilter({ selected, onChange }: ChainFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button
        onClick={() => onChange("all")}
        className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
          selected === "all"
            ? "bg-accent text-white"
            : "bg-bg-card text-text-secondary hover:bg-bg-hover border border-border"
        }`}
      >
        All Chains
      </button>
      {SUPPORTED_CHAINS.map((chain) => (
        <button
          key={chain.slug}
          onClick={() => onChange(chain.slug)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
            selected === chain.slug
              ? "bg-accent text-white"
              : "bg-bg-card text-text-secondary hover:bg-bg-hover border border-border"
          }`}
        >
          <span className="w-4 h-4 rounded-full bg-bg-hover flex items-center justify-center text-[8px]">
            {chain.name.charAt(0)}
          </span>
          {chain.name}
        </button>
      ))}
    </div>
  );
}
