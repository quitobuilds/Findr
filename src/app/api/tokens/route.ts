import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

// GET /api/tokens - List tokens with filtering and sorting
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const chain = searchParams.get("chain");
  const sort = searchParams.get("sort") || "trending";
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = Math.min(parseInt(searchParams.get("limit") || "50"), 100);
  const offset = (page - 1) * limit;

  const where: Record<string, unknown> = {
    status: "ACTIVE",
  };

  if (chain && chain !== "all") {
    where.chain = { slug: chain };
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { symbol: { contains: search, mode: "insensitive" } },
      { address: { contains: search, mode: "insensitive" } },
    ];
  }

  let orderBy: Record<string, string> = {};
  switch (sort) {
    case "newest":
      orderBy = { createdAt: "desc" };
      break;
    case "gainers":
      orderBy = { priceChange24h: "desc" };
      break;
    case "volume":
      orderBy = { volume24h: "desc" };
      break;
    case "marketcap":
      orderBy = { marketCap: "desc" };
      break;
    case "trending":
    default:
      orderBy = { volume24h: "desc" };
      break;
  }

  const [tokens, total] = await Promise.all([
    prisma.token.findMany({
      where,
      orderBy,
      skip: offset,
      take: limit,
      include: {
        chain: true,
        listedBy: {
          select: {
            id: true,
            name: true,
            twitterHandle: true,
            image: true,
            verified: true,
          },
        },
        _count: {
          select: { votes: true, comments: true },
        },
        votes: {
          select: { type: true },
        },
      },
    }),
    prisma.token.count({ where }),
  ]);

  const session = await auth();
  const userId = session?.user?.id;

  const enriched = tokens.map((token) => {
    const rocketCount = token.votes.filter((v) => v.type === "ROCKET").length;
    const skullCount = token.votes.filter((v) => v.type === "SKULL").length;

    let userVote: string | null = null;
    if (userId) {
      // Check user's vote from a separate query would be more efficient
      // but for simplicity we filter from the loaded votes
    }

    return {
      ...token,
      votes: undefined,
      rocketCount,
      skullCount,
      userVote,
    };
  });

  return NextResponse.json({
    tokens: enriched,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
}

// POST /api/tokens - Create a new token listing
export async function POST(request: NextRequest) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in with X to list tokens" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { verified: true },
  });

  if (!user?.verified) {
    return NextResponse.json(
      { error: "Your X account must be verified (5+ followers, 30+ days old) to list tokens" },
      { status: 403 }
    );
  }

  const body = await request.json();
  const { address, chainSlug, name, symbol, decimals, description, website, twitter, telegram, discord, logoUrl, pairAddress, dexName } = body;

  if (!address || !chainSlug || !name || !symbol) {
    return NextResponse.json(
      { error: "Address, chain, name, and symbol are required" },
      { status: 400 }
    );
  }

  // Find or create chain
  let chain = await prisma.chain.findUnique({ where: { slug: chainSlug } });
  if (!chain) {
    return NextResponse.json({ error: "Unsupported chain" }, { status: 400 });
  }

  // Check for duplicate
  const existing = await prisma.token.findUnique({
    where: { address_chainId: { address: address.toLowerCase(), chainId: chain.id } },
  });

  if (existing) {
    return NextResponse.json({ error: "This token is already listed on this chain" }, { status: 409 });
  }

  const token = await prisma.token.create({
    data: {
      address: address.toLowerCase(),
      name,
      symbol: symbol.toUpperCase(),
      decimals: decimals || 18,
      description,
      website,
      twitter,
      telegram,
      discord,
      logoUrl,
      pairAddress,
      dexName,
      chainId: chain.id,
      listedById: session.user.id,
    },
    include: {
      chain: true,
      listedBy: {
        select: { id: true, name: true, twitterHandle: true, image: true, verified: true },
      },
    },
  });

  return NextResponse.json(token, { status: 201 });
}
