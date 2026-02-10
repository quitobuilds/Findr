"use client";

import { useSession, signIn } from "next-auth/react";
import { useState, useEffect } from "react";
import { TokenCard } from "@/components/token/TokenCard";
import type { TokenWithDetails } from "@/types";
import { Twitter, Shield, AlertCircle, Coins } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const user = session?.user as { twitterHandle?: string; verified?: boolean } | undefined;
  const isVerified = user?.verified === true;
  const [tokens, setTokens] = useState<TokenWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user) {
      fetch("/api/user/tokens")
        .then((r) => r.json())
        .then((data) => setTokens(Array.isArray(data) ? data : []))
        .catch(() => setTokens([]))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [session]);

  if (status === "loading") {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-bg-card animate-pulse mx-auto" />
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <Twitter size={48} className="mx-auto text-accent mb-4" />
        <h1 className="text-2xl font-bold text-text-primary mb-2">Sign in to view your profile</h1>
        <p className="text-text-secondary mb-6">
          Connect your X account to list tokens and track your listings.
        </p>
        <button
          onClick={() => signIn("twitter")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium transition-colors"
        >
          <Twitter size={18} /> Sign in with X
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      {/* Profile header */}
      <div className="flex items-center gap-4 mb-8">
        {session.user.image && (
          <Image
            src={session.user.image}
            alt=""
            width={64}
            height={64}
            className="rounded-full border-2 border-border"
          />
        )}
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{session.user.name}</h1>
          {user?.twitterHandle && (
            <p className="text-text-muted">@{user.twitterHandle}</p>
          )}
          <div className="flex items-center gap-2 mt-1">
            {isVerified ? (
              <span className="flex items-center gap-1 text-xs text-green">
                <Shield size={12} /> Verified — can list tokens
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-orange">
                <AlertCircle size={12} /> Unverified — needs 5+ followers & 30+ day account
              </span>
            )}
          </div>
        </div>
      </div>

      {/* My listings */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">My Listings</h2>
        {isVerified && (
          <Link
            href="/list"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green/10 text-green hover:bg-green/20 text-sm font-medium transition-colors"
          >
            <Coins size={16} /> List New Token
          </Link>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-52 bg-bg-card border border-border rounded-xl animate-pulse" />
          ))}
        </div>
      ) : tokens.length === 0 ? (
        <div className="bg-bg-secondary rounded-xl border border-border p-12 text-center">
          <Coins size={32} className="mx-auto text-text-muted mb-3" />
          <p className="text-text-muted">You haven&apos;t listed any tokens yet.</p>
          {isVerified && (
            <Link
              href="/list"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
            >
              List your first token
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {tokens.map((token) => (
            <TokenCard key={token.id} token={token} />
          ))}
        </div>
      )}
    </div>
  );
}
