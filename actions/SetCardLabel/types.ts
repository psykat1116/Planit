import { z } from "zod";
import { ActionState } from "@/lib/CreateSafeAction";
import { SetCardLabel } from "./schema";

export type InputType = z.infer<typeof SetCardLabel>;
export type ReturnType = ActionState<InputType, { on: boolean }>;
