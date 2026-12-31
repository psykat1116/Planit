"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { findCard } from "@/lib/findCard";
import { CreateChecklistItem } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const card = await findCard(data.cardId, orgId);
    if (!card) return { error: "Card not found" };

    const last = await db.checklistItem.findFirst({
      where: { cardId: card.id },
      orderBy: { order: "desc" },
      select: { order: true },
    });

    const item = await db.checklistItem.create({
      data: {
        cardId: card.id,
        title: data.title,
        order: last ? last.order + 1 : 1,
      },
    });

    revalidatePath(`/board/${card.boardId}`);
    return { data: item };
  } catch (error) {
    return { error: "Failed to add step" };
  }
};

export const createChecklistItem = createSafeAction(CreateChecklistItem, handler);
