import { Prisma } from "@prisma/client";

const labels = {
  include: { label: true },
  orderBy: { label: { createdAt: "asc" } },
} satisfies Prisma.Card$labelsArgs;

const members = {
  orderBy: { createdAt: "asc" },
} satisfies Prisma.Card$membersArgs;

/** What a card on the board needs. */
export const boardCardInclude = {
  labels,
  members,
  checklist: { select: { isDone: true } },
  _count: { select: { comments: true } },
} satisfies Prisma.CardInclude;

/** What the card window needs. */
export const cardDetailsInclude = {
  labels,
  members,
  checklist: { orderBy: [{ order: "asc" }, { createdAt: "asc" }] },
  comments: { orderBy: { createdAt: "desc" } },
  list: {
    select: {
      title: true,
      boardId: true,
      board: { select: { labels: { orderBy: { createdAt: "asc" } } } },
    },
  },
} satisfies Prisma.CardInclude;
