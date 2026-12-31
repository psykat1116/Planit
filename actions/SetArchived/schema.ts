import { z } from "zod";

export const SetArchived = z.object({
  type: z.enum(["board", "list", "card"]),
  id: z.string(),
  archived: z.boolean(),
});
