import { db } from "./db";

/** Finds a card only if it belongs to this workspace. */
export const findCard = async (id: string, orgId: string) => {
  const card = await db.card.findUnique({
    where: { id, list: { board: { orgId } } },
    include: { list: { select: { boardId: true } } },
  });
  return card && { ...card, boardId: card.list.boardId };
};
