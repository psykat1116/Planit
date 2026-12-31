"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSafeAction } from "@/lib/CreateSafeAction";
import { findCard } from "@/lib/findCard";
import { getDisplayName } from "@/lib/displayName";
import { SetCardMember } from "./schema";
import { InputType, ReturnType } from "./types";

const handler = async (data: InputType): Promise<ReturnType> => {
  const { userId, orgId } = await auth();
  if (!userId || !orgId) {
    return { error: "Unauthorized" };
  }

  try {
    const card = await findCard(data.cardId, orgId);
    if (!card) return { error: "Card not found" };

    const { cardId, userId: memberId, on } = data;
    if (on) {
      // Ask Clerk who this is, so only real workspace members can be added.
      const clerk = await clerkClient();
      const { data: memberships } =
        await clerk.organizations.getOrganizationMembershipList({
          organizationId: orgId,
          userId: [memberId],
        });
      const person = memberships.find(
        ({ publicUserData }) => publicUserData?.userId === memberId
      )?.publicUserData;
      if (!person) return { error: "Member not found" };

      await db.cardMember.createMany({
        data: [
          {
            cardId,
            userId: memberId,
            userName: getDisplayName(person, person.identifier),
            userImage: person.imageUrl,
          },
        ],
        skipDuplicates: true,
      });
    } else {
      await db.cardMember.deleteMany({ where: { cardId, userId: memberId } });
    }

    revalidatePath(`/board/${card.boardId}`);
    return { data: { on } };
  } catch (error) {
    return { error: "Failed to update members" };
  }
};

export const setCardMember = createSafeAction(SetCardMember, handler);
