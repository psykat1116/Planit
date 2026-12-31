import { z } from "zod";

export const CreateComment = z.object({
  cardId: z.string(),
  text: z
    .string()
    .trim()
    .min(1, { message: "Write a comment first" })
    .max(2000, { message: "Comment is too long" }),
});
