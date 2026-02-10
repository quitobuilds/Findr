import NextAuth from "next-auth";
import Twitter from "next-auth/providers/twitter";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Twitter({
      clientId: process.env.AUTH_TWITTER_ID,
      clientSecret: process.env.AUTH_TWITTER_SECRET,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { twitterHandle: true, verified: true },
        });
        if (dbUser) {
          (session.user as unknown as Record<string, unknown>).twitterHandle = dbUser.twitterHandle;
          (session.user as unknown as Record<string, unknown>).verified = dbUser.verified;
        }
      }
      return session;
    },
    async signIn({ user, account, profile }) {
      if (account?.provider === "twitter" && profile) {
        const twitterProfile = profile as Record<string, unknown>;
        const twitterData = twitterProfile.data as Record<string, unknown> | undefined;
        const handle = (twitterData?.username as string) || (twitterProfile.screen_name as string);
        const twitterId = account.providerAccountId;

        // Bot check heuristics: account must have followers and be older than 30 days
        const metrics = twitterData?.public_metrics as Record<string, number> | undefined;
        const followersCount = metrics?.followers_count ?? 0;
        const createdAt = twitterData?.created_at as string | undefined;
        const accountAge = createdAt
          ? (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24)
          : 365;

        const passesCheck = followersCount >= 5 && accountAge >= 30;

        if (user.id) {
          await prisma.user.update({
            where: { id: user.id },
            data: {
              twitterHandle: handle || null,
              twitterId: twitterId,
              verified: passesCheck,
            },
          });
        }
      }
      return true;
    },
  },
  pages: {
    signIn: "/",
  },
});
