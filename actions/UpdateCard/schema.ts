import { z } from "zod";

export const UpdateCard = z.object({
  title: z.optional(
    z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? "Title is required"
            : "Title must be a string",
      })
      .min(3, {
        message: "Title must be at least 3 characters",
      })
  ),
  id: z.string(),
  boardId: z.string(),
  description: z.optional(
    z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? "Description is required"
            : "Description must be a string",
      })
      .min(3, {
        message: "Description is too short",
      })
  ),
  dueDate: z.date().nullable().optional(),
  isComplete: z.boolean().optional(),
});
