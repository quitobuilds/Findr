"use client";

import { formatUsd, formatPercent, compactNumber, shortenAddress, timeAgo } from "@/lib/format";
import { VoteButtons } from "@/components/token/VoteButtons";
import { CommentSection } from "@/components/token/CommentSection";
import {
  ExternalLink,
  Globe,
  Twitter,
  MessageCircle,
  Copy,
  Check,
  TrendingUp,
  BarChart3,
  Droplets,
  DollarSign,
  User,
  Clock,
  Shield,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import type { TokenWithDetails } from "@/types";

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  tokenId: string;
  user: {
    id: string;
    name: string | null;
    twitterHandle: string | null;
    image: string | null;
    verified: boolean;
  };
}

interface TokenDetailProps {
  token: TokenWithDetails & { comments: Comment[] };
}

export function TokenDetailView({ token }: TokenDetailProps) {
  const [copied, setCopied] = useState(false);
  const isPositive = (token.priceChange24h ?? 0) >= 0;

  function copyAddress() {
    navigator.clipboard.writeText(token.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const explorerUrl = token.chain.explorerUrl
    ? `${token.chain.explorerUrl}/token/${token.address}`
    : null;

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-bg-card flex items-center justify-center text-lg font-bold text-accent border border-border">
              {token.symbol.slice(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-text-primary">{token.name}</h1>
                <span className="text-text-muted text-lg">{token.symbol}</span>
                {token.verified && (
                  <Shield size={16} className="text-green" />
                )}
                {token.status === "RUGGED" && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-red/10 text-red text-xs">
                    <AlertTriangle size={12} /> Rugged
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-sm text-text-muted">
                <span className="px-2 py-0.5 rounded bg-bg-card border border-border text-xs">
                  {token.chain.name}
                </span>
                <button
                  onClick={copyAddress}
                  className="flex items-center gap-1 hover:text-text-primary transition-colors"
                >
                  {shortenAddress(token.address)}
                  {copied ? <Check size={12} className="text-green" /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mt-4">
            <span className="text-3xl font-bold text-text-primary">
              {formatUsd(token.priceUsd)}
            </span>
            {token.priceChange24h != null && (
              <span
                className={`flex items-center gap-1 text-lg font-medium ${
                  isPositive ? "text-green" : "text-red"
                }`}
              >
                <TrendingUp size={18} />
                {formatPercent(token.priceChange24h)}
              </span>
            )}
          </div>
        </div>

        {/* Vote + Links */}
        <div className="flex flex-col gap-3 lg:items-end">
          <VoteButtons
            tokenId={token.id}
            rocketCount={token.rocketCount}
            skullCount={token.skullCount}
            userVote={token.userVote ?? null}
          />
          <div className="flex items-center gap-2 flex-wrap">
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              >
                <Globe size={14} /> Website
              </a>
            )}
            {token.twitter && (
              <a
                href={`https://x.com/${token.twitter.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              >
                <Twitter size={14} /> Twitter
              </a>
            )}
            {token.telegram && (
              <a
                href={token.telegram.startsWith("http") ? token.telegram : `https://t.me/${token.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              >
                <MessageCircle size={14} /> Telegram
              </a>
            )}
            {explorerUrl && (
              <a
                href={explorerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-card border border-border text-sm text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-colors"
              >
                <ExternalLink size={14} /> Explorer
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Stats + Description */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard
              icon={<BarChart3 size={16} />}
              label="Volume 24h"
              value={token.volume24h ? `$${compactNumber(token.volume24h)}` : "--"}
            />
            <StatCard
              icon={<Droplets size={16} />}
              label="Liquidity"
              value={token.liquidity ? `$${compactNumber(token.liquidity)}` : "--"}
            />
            <StatCard
              icon={<DollarSign size={16} />}
              label="Market Cap"
              value={token.marketCap ? `$${compactNumber(token.marketCap)}` : "--"}
            />
            <StatCard
              icon={<DollarSign size={16} />}
              label="FDV"
              value={token.fdv ? `$${compactNumber(token.fdv)}` : "--"}
            />
          </div>

          {/* Chart placeholder */}
          <div className="bg-bg-secondary rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-text-primary">Price Chart</h3>
              <div className="flex gap-1">
                {(["5m", "1h", "6h", "24h", "7d", "30d"] as const).map((tf) => (
                  <button
                    key={tf}
                    className="px-2 py-1 rounded text-xs text-text-muted hover:text-text-primary hover:bg-bg-hover transition-colors first:bg-bg-hover first:text-text-primary"
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-64 flex items-center justify-center text-text-muted text-sm border border-dashed border-border rounded-lg">
              Chart integration ready — connect to DexScreener, GeckoTerminal, or Birdeye API
            </div>
          </div>

          {/* Description */}
          {token.description && (
            <div className="bg-bg-secondary rounded-xl border border-border p-6">
              <h3 className="text-sm font-medium text-text-primary mb-3">About</h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {token.description}
              </p>
            </div>
          )}

          {/* Token info */}
          <div className="bg-bg-secondary rounded-xl border border-border p-6">
            <h3 className="text-sm font-medium text-text-primary mb-4">Token Info</h3>
            <div className="space-y-3 text-sm">
              <InfoRow label="Contract" value={token.address} mono />
              <InfoRow label="Chain" value={token.chain.name} />
              <InfoRow label="Decimals" value={String(token.decimals)} />
              {token.pairAddress && (
                <InfoRow label="Pair Address" value={token.pairAddress} mono />
              )}
              {token.dexName && <InfoRow label="DEX" value={token.dexName} />}
              {token.totalSupply && (
                <InfoRow label="Total Supply" value={token.totalSupply} />
              )}
            </div>
          </div>

          {/* Listed by */}
          <div className="bg-bg-secondary rounded-xl border border-border p-4">
            <div className="flex items-center gap-3">
              <User size={16} className="text-text-muted" />
              <span className="text-sm text-text-muted">Listed by</span>
              <span className="text-sm text-text-primary font-medium">
                {token.listedBy.twitterHandle
                  ? `@${token.listedBy.twitterHandle}`
                  : token.listedBy.name || "Anonymous"}
              </span>
              {token.listedBy.verified && (
                <span className="w-2 h-2 rounded-full bg-green" />
              )}
              <span className="text-xs text-text-muted ml-auto flex items-center gap-1">
                <Clock size={12} />
                {timeAgo(token.createdAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Comments */}
        <div>
          <CommentSection tokenId={token.id} initialComments={token.comments} />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-bg-secondary rounded-xl border border-border p-4">
      <div className="flex items-center gap-1.5 text-text-muted mb-1">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <span className="text-lg font-semibold text-text-primary">{value}</span>
    </div>
  );
}

function InfoRow({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
      <span className="text-text-muted">{label}</span>
      <span
        className={`text-text-primary ${mono ? "font-mono text-xs" : ""} max-w-[60%] truncate`}
      >
        {value}
      </span>
    </div>
  );
}
