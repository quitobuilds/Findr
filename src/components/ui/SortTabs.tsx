"use client";

import { Flame, Clock, TrendingUp, BarChart3, DollarSign } from "lucide-react";

const SORTS = [
  { key: "trending", label: "Trending", icon: Flame },
  { key: "newest", label: "New Listings", icon: Clock },
  { key: "gainers", label: "Top Gainers", icon: TrendingUp },
  { key: "volume", label: "Volume", icon: BarChart3 },
  { key: "marketcap", label: "Market Cap", icon: DollarSign },
] as const;

interface SortTabsProps {
  selected: string;
  onChange: (sort: string) => void;
}

export function SortTabs({ selected, onChange }: SortTabsProps) {
  return (
    <div className="flex items-center gap-1 bg-bg-card rounded-lg p-1 border border-border">
      {SORTS.map(({ key, label, icon: Icon }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            selected === key
              ? "bg-accent text-white"
              : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
          }`}
        >
          <Icon size={14} />
          <span className="hidden md:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
