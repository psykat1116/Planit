import { z } from "zod";

export const SetCardLabel = z.object({
  cardId: z.string(),
  labelId: z.string(),
  on: z.boolean(),
});
