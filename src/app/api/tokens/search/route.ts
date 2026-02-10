import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/tokens/search?q=... - Quick search for tokens
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");

  if (!q || q.length < 2) {
    return NextResponse.json([]);
  }

  const tokens = await prisma.token.findMany({
    where: {
      status: "ACTIVE",
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { symbol: { contains: q, mode: "insensitive" } },
        { address: { startsWith: q.toLowerCase() } },
      ],
    },
    select: {
      id: true,
      name: true,
      symbol: true,
      address: true,
      logoUrl: true,
      priceUsd: true,
      priceChange24h: true,
      chain: { select: { name: true, slug: true, icon: true } },
    },
    take: 10,
    orderBy: { volume24h: "desc" },
  });

  return NextResponse.json(tokens);
}
