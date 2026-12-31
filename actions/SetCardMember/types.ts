import { z } from "zod";
import { ActionState } from "@/lib/CreateSafeAction";
import { SetCardMember } from "./schema";

export type InputType = z.infer<typeof SetCardMember>;
export type ReturnType = ActionState<InputType, { on: boolean }>;
