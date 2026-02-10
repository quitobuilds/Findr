"use client";

import Link from "next/link";
import { Plus, Flame } from "lucide-react";
import { SignInButton } from "@/components/auth/SignInButton";
import { SearchBar } from "@/components/ui/SearchBar";
import { useSession } from "next-auth/react";
import type { AppUser } from "@/types";

export function Header() {
  const { data: session } = useSession();
  const user = session?.user as AppUser | undefined;
  const isVerified = user?.verified === true;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Flame className="text-accent" size={24} />
          <span className="text-xl font-bold text-text-primary">Findr</span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-md hidden sm:block">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {session?.user && isVerified && (
            <Link
              href="/list"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-green/10 text-green hover:bg-green/20 text-sm font-medium transition-colors"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">List Token</span>
            </Link>
          )}
          <SignInButton />
        </div>
      </div>
    </header>
  );
}
