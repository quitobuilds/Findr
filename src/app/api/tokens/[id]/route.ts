import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

// GET /api/tokens/:id - Get token details
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const token = await prisma.token.findUnique({
    where: { id },
    include: {
      chain: true,
      listedBy: {
        select: { id: true, name: true, twitterHandle: true, image: true, verified: true },
      },
      votes: {
        select: { type: true, userId: true },
      },
      comments: {
        include: {
          user: {
            select: { id: true, name: true, twitterHandle: true, image: true, verified: true },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      },
      _count: { select: { votes: true, comments: true } },
    },
  });

  if (!token) {
    return NextResponse.json({ error: "Token not found" }, { status: 404 });
  }

  const session = await auth();
  const userId = session?.user?.id;

  const rocketCount = token.votes.filter((v) => v.type === "ROCKET").length;
  const skullCount = token.votes.filter((v) => v.type === "SKULL").length;
  const userVote = userId
    ? token.votes.find((v) => v.userId === userId)?.type ?? null
    : null;

  return NextResponse.json({
    ...token,
    votes: undefined,
    rocketCount,
    skullCount,
    userVote,
  });
}

// POST /api/tokens/:id - Vote or comment on a token
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const body = await request.json();
  const { action, type, content } = body;

  if (action === "vote") {
    if (!["ROCKET", "SKULL"].includes(type)) {
      return NextResponse.json({ error: "Invalid vote type" }, { status: 400 });
    }

    const existing = await prisma.vote.findUnique({
      where: { userId_tokenId: { userId: session.user.id, tokenId: id } },
    });

    if (existing) {
      if (existing.type === type) {
        // Remove vote if same type
        await prisma.vote.delete({ where: { id: existing.id } });
        return NextResponse.json({ action: "removed" });
      }
      // Change vote
      await prisma.vote.update({ where: { id: existing.id }, data: { type } });
      return NextResponse.json({ action: "changed", type });
    }

    await prisma.vote.create({
      data: { type, userId: session.user.id, tokenId: id },
    });
    return NextResponse.json({ action: "voted", type });
  }

  if (action === "comment") {
    if (!content?.trim()) {
      return NextResponse.json({ error: "Comment cannot be empty" }, { status: 400 });
    }

    const comment = await prisma.comment.create({
      data: {
        content: content.trim().slice(0, 1000),
        userId: session.user.id,
        tokenId: id,
      },
      include: {
        user: {
          select: { id: true, name: true, twitterHandle: true, image: true, verified: true },
        },
      },
    });

    return NextResponse.json(comment, { status: 201 });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
