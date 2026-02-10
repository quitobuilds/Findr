import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <SearchX size={48} className="mx-auto text-text-muted mb-4" />
      <h1 className="text-2xl font-bold text-text-primary mb-2">Not Found</h1>
      <p className="text-text-secondary mb-6">
        The page or token you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover text-white font-medium transition-colors"
      >
        Back to discovery
      </Link>
    </div>
  );
}
