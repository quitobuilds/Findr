"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signIn } from "next-auth/react";
import { SUPPORTED_CHAINS } from "@/lib/chains";
import type { AppUser } from "@/types";
import {
  Coins,
  Link as LinkIcon,
  Twitter,
  MessageCircle,
  Globe,
  Image as ImageIcon,
  ArrowRight,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export function ListTokenForm() {
  const { data: session } = useSession();
  const router = useRouter();
  const user = session?.user as AppUser | undefined;
  const isVerified = user?.verified === true;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    chainSlug: "",
    address: "",
    name: "",
    symbol: "",
    decimals: 18,
    description: "",
    website: "",
    twitter: "",
    telegram: "",
    discord: "",
    logoUrl: "",
    pairAddress: "",
    dexName: "",
  });

  function update(field: string, value: string | number) {
    setForm((f) => ({ ...f, [field]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to list token");
        setLoading(false);
        return;
      }

      const token = await res.json();
      setSuccess(true);
      setTimeout(() => {
        router.push(`/token/${token.chain.slug}/${token.address}`);
      }, 1500);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!session?.user) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <Coins size={48} className="mx-auto text-accent mb-4" />
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          List a Token for Free
        </h2>
        <p className="text-text-secondary mb-6">
          Connect your X account to verify you&apos;re human, then list any token on any chain.
        </p>
        <button
          onClick={() => signIn("twitter")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium transition-colors"
        >
          <Twitter size={18} />
          Sign in with X to continue
        </button>
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <AlertCircle size={48} className="mx-auto text-orange mb-4" />
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Account Not Yet Verified
        </h2>
        <p className="text-text-secondary mb-4">
          To prevent bots, your X account needs at least <strong>5 followers</strong> and
          must be <strong>30+ days old</strong> to list tokens.
        </p>
        <p className="text-sm text-text-muted">
          Signed in as @{user?.twitterHandle ?? ""}
        </p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-lg mx-auto text-center py-20">
        <CheckCircle size={48} className="mx-auto text-green mb-4" />
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Token Listed!
        </h2>
        <p className="text-text-secondary">Redirecting to your token page...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">List a Token</h1>
        <p className="text-text-secondary mt-1">
          Free listing on any supported chain. Step {step} of 3.
        </p>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              s <= step ? "bg-accent" : "bg-border"
            }`}
          />
        ))}
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red/10 border border-red/20 text-red text-sm mb-6">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Step 1: Chain & Contract */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Select Chain
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SUPPORTED_CHAINS.map((chain) => (
                <button
                  key={chain.slug}
                  type="button"
                  onClick={() => update("chainSlug", chain.slug)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    form.chainSlug === chain.slug
                      ? "bg-accent text-white border border-accent"
                      : "bg-bg-card text-text-secondary border border-border hover:bg-bg-hover"
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-bg-hover flex items-center justify-center text-[9px]">
                    {chain.name.charAt(0)}
                  </span>
                  {chain.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Contract Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => update("address", e.target.value)}
              placeholder="0x... or token mint address"
              className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            disabled={!form.chainSlug || !form.address}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium disabled:opacity-50 transition-colors"
          >
            Continue
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Step 2: Token Info */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Token Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                placeholder="e.g. Wrapped Bitcoin"
                className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Symbol
              </label>
              <input
                type="text"
                value={form.symbol}
                onChange={(e) => update("symbol", e.target.value)}
                placeholder="e.g. WBTC"
                className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Decimals
            </label>
            <input
              type="number"
              value={form.decimals}
              onChange={(e) => update("decimals", parseInt(e.target.value) || 18)}
              className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description (optional)
            </label>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="What does this token do?"
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Logo URL (optional)
            </label>
            <div className="relative">
              <ImageIcon
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="url"
                value={form.logoUrl}
                onChange={(e) => update("logoUrl", e.target.value)}
                placeholder="https://..."
                className="w-full h-11 pl-9 pr-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-6 py-2.5 rounded-lg bg-bg-card text-text-secondary border border-border hover:bg-bg-hover transition-colors"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              disabled={!form.name || !form.symbol}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium disabled:opacity-50 transition-colors"
            >
              Continue
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Links & DEX Info */}
      {step === 3 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Website (optional)
            </label>
            <div className="relative">
              <Globe
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="url"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                placeholder="https://..."
                className="w-full h-11 pl-9 pr-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Twitter/X (optional)
              </label>
              <div className="relative">
                <Twitter
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="text"
                  value={form.twitter}
                  onChange={(e) => update("twitter", e.target.value)}
                  placeholder="@handle"
                  className="w-full h-11 pl-9 pr-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Telegram (optional)
              </label>
              <div className="relative">
                <MessageCircle
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
                />
                <input
                  type="text"
                  value={form.telegram}
                  onChange={(e) => update("telegram", e.target.value)}
                  placeholder="t.me/..."
                  className="w-full h-11 pl-9 pr-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Discord (optional)
            </label>
            <div className="relative">
              <LinkIcon
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                value={form.discord}
                onChange={(e) => update("discord", e.target.value)}
                placeholder="discord.gg/..."
                className="w-full h-11 pl-9 pr-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Pair Address (optional)
              </label>
              <input
                type="text"
                value={form.pairAddress}
                onChange={(e) => update("pairAddress", e.target.value)}
                placeholder="LP pair address"
                className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                DEX Name (optional)
              </label>
              <input
                type="text"
                value={form.dexName}
                onChange={(e) => update("dexName", e.target.value)}
                placeholder="e.g. Uniswap, Raydium"
                className="w-full h-11 px-4 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-6 py-2.5 rounded-lg bg-bg-card text-text-secondary border border-border hover:bg-bg-hover transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-green hover:bg-green/90 text-white font-medium disabled:opacity-50 transition-colors"
            >
              {loading ? "Listing..." : "List Token"}
              <Coins size={16} />
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
