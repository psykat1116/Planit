"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { findCard } from "@/lib/findCard";
import { SetCardLabel } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const card = await findCard(data.cardId, orgId);
    if (!card) return { error: "Card not found" };

    const { cardId, labelId, on } = data;
    if (on) {
      const label = await db.label.findUnique({
        where: { id: labelId, boardId: card.boardId },
      });
      if (!label) return { error: "Label not found" };

      await db.cardLabel.createMany({
        data: [{ cardId, labelId }],
        skipDuplicates: true,
      });
    } else {
      await db.cardLabel.deleteMany({ where: { cardId, labelId } });
    }

    revalidatePath(`/board/${card.boardId}`);
    return { data: { on } };
  } catch (error) {
    return { error: "Failed to update labels" };
  }
};

export const setCardLabel = createSafeAction(SetCardLabel, handler);
