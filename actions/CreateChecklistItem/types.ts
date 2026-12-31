import { z } from "zod";
import { ChecklistItem } from "@prisma/client";
import { ActionState } from "@/lib/CreateSafeAction";
import { CreateChecklistItem } from "./schema";

export type InputType = z.infer<typeof CreateChecklistItem>;
export type ReturnType = ActionState<InputType, ChecklistItem>;
