import { auth } from "@clerk/nextjs/server";
import { db } from "./db";

const DAY_IN_MS = 86400000;

export const getSubscription = async () => {
  const { orgId } = await auth();
  if (!orgId) {
    return { isPro: false, endedAt: null };
  }

  const orgSubscription = await db.orgSubscription.findUnique({
    where: {
      orgId,
    },
    select: {
      stripeCurrentPeriodEnd: true,
      stripePriceId: true,
    },
  });

  const periodEnd = orgSubscription?.stripeCurrentPeriodEnd;
  if (!orgSubscription?.stripePriceId || !periodEnd) {
    return { isPro: false, endedAt: null };
  }

  // One extra day, in case the renewal message from Stripe arrives late.
  const isPro = periodEnd.getTime() + DAY_IN_MS > Date.now();
  return { isPro, endedAt: isPro ? null : periodEnd };
};

export const checkSubscription = async () => {
  const { isPro } = await getSubscription();
  return isPro;
};
