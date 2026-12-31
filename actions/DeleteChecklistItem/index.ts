"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { DeleteChecklistItem } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const { card, ...item } = await db.checklistItem.delete({
      where: { id: data.id, card: { list: { board: { orgId } } } },
      include: { card: { select: { list: { select: { boardId: true } } } } },
    });

    revalidatePath(`/board/${card.list.boardId}`);
    return { data: item };
  } catch (error) {
    return { error: "Failed to remove step" };
  }
};

export const deleteChecklistItem = createSafeAction(DeleteChecklistItem, handler);
