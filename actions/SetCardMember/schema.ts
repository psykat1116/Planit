import { z } from "zod";

export const SetCardMember = z.object({
  cardId: z.string(),
  userId: z.string(),
  on: z.boolean(),
});
