"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { LogOut, Twitter } from "lucide-react";
import { useState } from "react";
import type { AppUser } from "@/types";

export function SignInButton() {
  const { data: session, status } = useSession();
  const [showMenu, setShowMenu] = useState(false);

  if (status === "loading") {
    return (
      <div className="h-9 w-24 bg-bg-card rounded-lg animate-pulse" />
    );
  }

  if (session?.user) {
    const user = session.user as AppUser;
    const handle = user.twitterHandle;
    const isVerified = user.verified === true;

    return (
      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-border hover:bg-bg-hover transition-colors"
        >
          {session.user.image && (
            <Image
              src={session.user.image}
              alt=""
              width={24}
              height={24}
              className="rounded-full"
            />
          )}
          <span className="text-sm text-text-primary max-w-[120px] truncate">
            {handle ? `@${handle}` : session.user.name}
          </span>
          {isVerified && (
            <span className="w-2 h-2 rounded-full bg-green" title="Verified" />
          )}
        </button>

        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowMenu(false)}
            />
            <div className="absolute right-0 top-full mt-2 w-48 bg-bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-medium text-text-primary truncate">
                  {session.user.name}
                </p>
                {handle && (
                  <p className="text-xs text-text-muted">@{handle}</p>
                )}
                <p className="text-xs mt-1">
                  {isVerified ? (
                    <span className="text-green">Verified</span>
                  ) : (
                    <span className="text-orange">Unverified</span>
                  )}
                </p>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-text-secondary hover:bg-bg-hover transition-colors"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn("twitter")}
      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
    >
      <Twitter size={16} />
      Sign in with X
    </button>
  );
}
