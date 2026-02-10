import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { SessionProvider } from "@/components/auth/SessionProvider";

export const metadata: Metadata = {
  title: "Findr - Token Discovery Platform",
  description:
    "Discover and list tokens across every chain. Social-verified, community-driven token discovery.",
  keywords: ["crypto", "tokens", "dex", "screener", "defi", "trading"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif" }}>
        <SessionProvider>
          <Header />
          <main className="pt-16">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
