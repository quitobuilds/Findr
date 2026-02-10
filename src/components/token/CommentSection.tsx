"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import Image from "next/image";
import { Send } from "lucide-react";
import { timeAgo } from "@/lib/format";

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    twitterHandle: string | null;
    image: string | null;
    verified: boolean;
  };
}

interface CommentSectionProps {
  tokenId: string;
  initialComments: Comment[];
}

export function CommentSection({ tokenId, initialComments }: CommentSectionProps) {
  const { data: session } = useSession();
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [content, setContent] = useState("");
  const [posting, setPosting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!session?.user) {
      signIn("twitter");
      return;
    }
    if (!content.trim()) return;

    setPosting(true);
    try {
      const res = await fetch(`/api/tokens/${tokenId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "comment", content }),
      });
      if (res.ok) {
        const comment = await res.json();
        setComments([comment, ...comments]);
        setContent("");
      }
    } catch {
      // silent
    } finally {
      setPosting(false);
    }
  }

  return (
    <div className="bg-bg-secondary rounded-xl border border-border">
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-medium text-text-primary">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Comment input */}
      <form onSubmit={handleSubmit} className="p-4 border-b border-border">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-bg-card border border-border flex items-center justify-center shrink-0">
            {session?.user?.image ? (
              <Image
                src={session.user.image}
                alt=""
                width={32}
                height={32}
                className="rounded-full"
              />
            ) : (
              <span className="text-xs text-text-muted">?</span>
            )}
          </div>
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={
                session?.user
                  ? "Share your thoughts..."
                  : "Sign in with X to comment"
              }
              disabled={!session?.user || posting}
              maxLength={1000}
              className="flex-1 h-9 px-3 rounded-lg bg-bg-card border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent disabled:opacity-50 transition-colors"
            />
            <button
              type="submit"
              disabled={!session?.user || posting || !content.trim()}
              className="h-9 px-3 rounded-lg bg-accent hover:bg-accent-hover text-white disabled:opacity-50 transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </form>

      {/* Comments list */}
      <div className="divide-y divide-border/50">
        {comments.length === 0 && (
          <div className="p-8 text-center text-text-muted text-sm">
            No comments yet. Be the first!
          </div>
        )}
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3 p-4">
            <div className="w-8 h-8 rounded-full bg-bg-card border border-border flex items-center justify-center shrink-0">
              {comment.user.image ? (
                <Image
                  src={comment.user.image}
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              ) : (
                <span className="text-xs text-text-muted">
                  {(comment.user.name || "?").charAt(0)}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-text-primary">
                  {comment.user.twitterHandle
                    ? `@${comment.user.twitterHandle}`
                    : comment.user.name || "Anonymous"}
                </span>
                {comment.user.verified && (
                  <span className="w-1.5 h-1.5 rounded-full bg-green" />
                )}
                <span className="text-xs text-text-muted">
                  {timeAgo(comment.createdAt)}
                </span>
              </div>
              <p className="text-sm text-text-secondary break-words">
                {comment.content}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
