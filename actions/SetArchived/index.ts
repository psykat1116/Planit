"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { createAuditLog } from "@/lib/CreateAuditLog";
import { ACTION, ENTITY_TYPE } from "@prisma/client";
import { SetArchived } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const { type, id, archived } = data;
    const archivedAt = archived ? new Date() : null;
    let boardId = id;
    let title: string;

    if (type === "board") {
      const board = await db.board.update({
        where: { id, orgId },
        data: { archivedAt },
      });
      title = board.title;
    } else if (type === "list") {
      const list = await db.list.findUnique({
        where: { id, board: { orgId } },
      });
      if (!list) return { error: "List not found" };

      // A restored list goes to the end of the board.
      const last = await db.list.aggregate({
        where: { boardId: list.boardId, archivedAt: null },
        _max: { order: true },
      });
      await db.list.update({
        where: { id },
        data: {
          archivedAt,
          order: archived ? undefined : (last._max.order ?? 0) + 1,
        },
      });
      boardId = list.boardId;
      title = list.title;
    } else {
      const card = await db.card.findUnique({
        where: { id, list: { board: { orgId } } },
        include: { list: true },
      });
      if (!card) return { error: "Card not found" };
      if (!archived && card.list.archivedAt) {
        return { error: `Restore the list "${card.list.title}" first` };
      }

      // A restored card goes to the end of its list.
      const last = await db.card.aggregate({
        where: { listId: card.listId, archivedAt: null },
        _max: { order: true },
      });
      await db.card.update({
        where: { id },
        data: {
          archivedAt,
          order: archived ? undefined : (last._max.order ?? 0) + 1,
        },
      });
      boardId = card.list.boardId;
      title = card.title;
    }

    await createAuditLog({
      action: archived ? ACTION.ARCHIVE : ACTION.RESTORE,
      entityId: id,
      entityType: ENTITY_TYPE[type.toUpperCase() as keyof typeof ENTITY_TYPE],
      entityTitle: title,
    });

    revalidatePath(`/organization/${orgId}`);
    revalidatePath(`/board/${boardId}`);
    return { data: { title } };
  } catch (error) {
    return { error: "Failed to update the archive" };
  }
};

export const setArchived = createSafeAction(SetArchived, handler);
