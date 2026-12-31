import { z } from "zod";

export const UpdateChecklistItem = z.object({
  id: z.string(),
  isDone: z.boolean(),
});
