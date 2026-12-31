"use server";
import { z } from "zod";
import { db } from "@/lib/db";
import { InputType, ReturnType } from "./types";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { UpdateCardOrder } from "./Schema";
import { createAuditLog } from "@/lib/CreateAuditLog";
import { ACTION, ENTITY_TYPE } from "@prisma/client";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();

  if (!userId || !orgId) {
    return {
      error: "401 Unauthorized",
    };
  }

  const { items, boardId } = data;

  let cards;
  try {
    // The update below only checks where each card is now, so check where it is
    // going too: every destination list must be on this workspace's board.
    const listIds = Array.from(new Set(items.map((card) => card.listId)));
    const allowedLists = await db.list.count({
      where: { id: { in: listIds }, boardId, archivedAt: null, board: { orgId } },
    });

    if (allowedLists !== listIds.length) {
      return { error: "List not found" };
    }

    const transaction = items.map((card) => {
      return db.card.update({
        where: {
          id: card.id,
          list: {
            boardId,
            board: {
              orgId,
            },
          },
        },
        data: {
          order: card.order,
          listId: card.listId,
        },
      });
    });

    cards = await db.$transaction(transaction);
  } catch (error) {
    return {
      error: "Failed to reordered list",
    };
  }

  revalidatePath(`/board/${boardId}`);
  return { data: cards };
};

export const updateCardOrder = createSafeAction(UpdateCardOrder, handler);
