import { z } from "zod";
import { templateIds } from "@/lib/templates";

export const CreateBoard = z.object({
  title: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Title is required"
          : "Title is invalid type",
    })
    .min(3, {
      message: "Title is too short",
    })
    .max(50, {
      message: "Title is too long",
    }),
  image: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Image is required"
        : "Image is invalid type",
  }),
  template: z.enum(templateIds).optional(),
});
