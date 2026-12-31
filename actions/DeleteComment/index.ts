"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { DeleteComment } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    // People can only delete their own comments.
    const { card, ...comment } = await db.comment.delete({
      where: { id: data.id, userId, card: { list: { board: { orgId } } } },
      include: { card: { select: { list: { select: { boardId: true } } } } },
    });

    revalidatePath(`/board/${card.list.boardId}`);
    return { data: comment };
  } catch (error) {
    return { error: "Failed to delete comment" };
  }
};

export const deleteComment = createSafeAction(DeleteComment, handler);
