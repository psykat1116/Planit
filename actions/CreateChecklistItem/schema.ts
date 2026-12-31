import { z } from "zod";

export const CreateChecklistItem = z.object({
  cardId: z.string(),
  title: z
    .string()
    .trim()
    .min(1, { message: "Write a step first" })
    .max(200, { message: "Step is too long" }),
});
