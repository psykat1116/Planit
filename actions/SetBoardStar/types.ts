import { z } from "zod";
import { ActionState } from "@/lib/CreateSafeAction";
import { SetBoardStar } from "./schema";

export type InputType = z.infer<typeof SetBoardStar>;
export type ReturnType = ActionState<InputType, { starred: boolean }>;
