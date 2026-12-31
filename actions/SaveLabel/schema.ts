import { z } from "zod";
import { labelColorKeys } from "@/lib/labels";

export const SaveLabel = z.object({
  // Leave out to create a new label.
  id: z.string().optional(),
  boardId: z.string(),
  // A new label is also put on this card.
  cardId: z.string().optional(),
  name: z
    .string()
    .trim()
    .min(1, { message: "Name is required" })
    .max(30, { message: "Name is too long" }),
  color: z.enum(labelColorKeys),
});
