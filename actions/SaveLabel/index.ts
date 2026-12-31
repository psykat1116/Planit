"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { findCard } from "@/lib/findCard";
import { SaveLabel } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const { id, boardId, cardId, name, color } = data;
    const board = await db.board.findUnique({ where: { id: boardId, orgId } });
    if (!board) return { error: "Board not found" };

    if (cardId) {
      const card = await findCard(cardId, orgId);
      if (card?.boardId !== boardId) return { error: "Card not found" };
    }

    const label = id
      ? await db.label.update({
          where: { id, boardId },
          data: { name, color },
        })
      : await db.label.create({
          data: {
            boardId,
            name,
            color,
            cards: cardId ? { create: { cardId } } : undefined,
          },
        });

    revalidatePath(`/board/${boardId}`);
    return { data: label };
  } catch (error) {
    return { error: "Failed to save label" };
  }
};

export const saveLabel = createSafeAction(SaveLabel, handler);
