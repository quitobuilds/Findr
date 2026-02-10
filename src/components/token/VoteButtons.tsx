"use client";

import { useState } from "react";
import { Rocket, Skull } from "lucide-react";
import { useSession } from "next-auth/react";
import { signIn } from "next-auth/react";

interface VoteButtonsProps {
  tokenId: string;
  rocketCount: number;
  skullCount: number;
  userVote: "ROCKET" | "SKULL" | null;
}

export function VoteButtons({
  tokenId,
  rocketCount: initialRockets,
  skullCount: initialSkulls,
  userVote: initialVote,
}: VoteButtonsProps) {
  const { data: session } = useSession();
  const [rocketCount, setRocketCount] = useState(initialRockets);
  const [skullCount, setSkullCount] = useState(initialSkulls);
  const [userVote, setUserVote] = useState(initialVote);
  const [loading, setLoading] = useState(false);

  async function vote(type: "ROCKET" | "SKULL") {
    if (!session?.user) {
      signIn("twitter");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/tokens/${tokenId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "vote", type }),
      });
      const data = await res.json();

      if (data.action === "removed") {
        if (type === "ROCKET") setRocketCount((c) => c - 1);
        else setSkullCount((c) => c - 1);
        setUserVote(null);
      } else if (data.action === "changed") {
        if (type === "ROCKET") {
          setRocketCount((c) => c + 1);
          setSkullCount((c) => c - 1);
        } else {
          setSkullCount((c) => c + 1);
          setRocketCount((c) => c - 1);
        }
        setUserVote(type);
      } else if (data.action === "voted") {
        if (type === "ROCKET") setRocketCount((c) => c + 1);
        else setSkullCount((c) => c + 1);
        setUserVote(type);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => vote("ROCKET")}
        disabled={loading}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
          userVote === "ROCKET"
            ? "bg-green/20 text-green border border-green/30"
            : "bg-bg-card text-text-secondary border border-border hover:bg-bg-hover hover:text-green"
        }`}
      >
        <Rocket size={16} />
        <span>{rocketCount}</span>
      </button>
      <button
        onClick={() => vote("SKULL")}
        disabled={loading}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
          userVote === "SKULL"
            ? "bg-red/20 text-red border border-red/30"
            : "bg-bg-card text-text-secondary border border-border hover:bg-bg-hover hover:text-red"
        }`}
      >
        <Skull size={16} />
        <span>{skullCount}</span>
      </button>
    </div>
  );
}
