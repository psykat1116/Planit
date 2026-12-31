import { z } from "zod";

export const SetBoardStar = z.object({
  boardId: z.string(),
  starred: z.boolean(),
});
