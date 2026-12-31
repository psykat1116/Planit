"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { SetBoardStar } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const { boardId, starred } = data;
    const board = await db.board.findUnique({ where: { id: boardId, orgId } });
    if (!board) return { error: "Board not found" };

    if (starred) {
      await db.boardStar.createMany({
        data: [{ boardId, userId }],
        skipDuplicates: true,
      });
    } else {
      await db.boardStar.deleteMany({ where: { boardId, userId } });
    }

    revalidatePath(`/organization/${orgId}`);
    revalidatePath(`/board/${boardId}`);
    return { data: { starred } };
  } catch (error) {
    return { error: "Failed to update star" };
  }
};

export const setBoardStar = createSafeAction(SetBoardStar, handler);
