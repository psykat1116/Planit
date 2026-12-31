import { z } from "zod";

export const UpdateBoard = z.object({
  title: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Title is required"
          : "Title must be a string",
    })
    .min(3, {
      message: "Title must be at least 3 characters",
    }),
  id: z.string(),
});
