import { z } from "zod";
import { ActionState } from "@/lib/CreateSafeAction";
import { SetArchived } from "./schema";

export type InputType = z.infer<typeof SetArchived>;
export type ReturnType = ActionState<InputType, { title: string }>;
