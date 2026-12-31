import type { List, Prisma } from "@prisma/client";
import type { boardCardInclude, cardDetailsInclude } from "@/lib/cardQueries";

export type BoardCard = Prisma.CardGetPayload<{
  include: typeof boardCardInclude;
}>;
export type ListWithCards = List & { cards: BoardCard[] };

// Sent as JSON, so its dates arrive in the browser as strings.
export type CardDetails = Prisma.CardGetPayload<{
  include: typeof cardDetailsInclude;
}>;
