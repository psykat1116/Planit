"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { findCard } from "@/lib/findCard";
import { getDisplayName } from "@/lib/displayName";
import { CreateComment } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const card = await findCard(data.cardId, orgId);
    if (!card) return { error: "Card not found" };

    const user = await currentUser();
    if (!user) return { error: "Unauthorized" };

    const comment = await db.comment.create({
      data: {
        cardId: card.id,
        text: data.text,
        userId,
        userName: getDisplayName(user),
        userImage: user.imageUrl,
      },
    });

    revalidatePath(`/board/${card.boardId}`);
    return { data: comment };
  } catch (error) {
    return { error: "Failed to add comment" };
  }
};

export const createComment = createSafeAction(CreateComment, handler);
