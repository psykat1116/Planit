"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { DeleteLabel } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const label = await db.label.delete({
      where: { id: data.id, board: { orgId } },
    });

    revalidatePath(`/board/${label.boardId}`);
    return { data: label };
  } catch (error) {
    return { error: "Failed to delete label" };
  }
};

export const deleteLabel = createSafeAction(DeleteLabel, handler);
