import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { TokenDetailView } from "./TokenDetailView";

interface Props {
  params: Promise<{ chain: string; address: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { chain, address } = await params;
  const token = await prisma.token.findFirst({
    where: {
      address: address.toLowerCase(),
      chain: { slug: chain },
    },
    select: { name: true, symbol: true },
  });

  if (!token) return { title: "Token Not Found - Findr" };

  return {
    title: `${token.name} (${token.symbol}) - Findr`,
    description: `View ${token.name} price, chart, and community sentiment on Findr`,
  };
}

export default async function TokenDetailPage({ params }: Props) {
  const { chain, address } = await params;

  const token = await prisma.token.findFirst({
    where: {
      address: address.toLowerCase(),
      chain: { slug: chain },
    },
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

  if (!token) notFound();

  const session = await auth();
  const userId = session?.user?.id;

  const rocketCount = token.votes.filter((v) => v.type === "ROCKET").length;
  const skullCount = token.votes.filter((v) => v.type === "SKULL").length;
  const userVote = userId
    ? (token.votes.find((v) => v.userId === userId)?.type ?? null)
    : null;

  const serialized = {
    ...token,
    votes: undefined,
    createdAt: token.createdAt.toISOString(),
    updatedAt: token.updatedAt.toISOString(),
    athDate: token.athDate?.toISOString() ?? null,
    chain: { ...token.chain, createdAt: token.chain.createdAt.toISOString() },
    comments: token.comments.map((c) => ({
      ...c,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    })),
    rocketCount,
    skullCount,
    userVote,
  };

  return <TokenDetailView token={serialized as never} />;
}
