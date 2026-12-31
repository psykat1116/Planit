import { z } from "zod";
import { Label } from "@prisma/client";
import { ActionState } from "@/lib/CreateSafeAction";
import { SaveLabel } from "./schema";

export type InputType = z.infer<typeof SaveLabel>;
export type ReturnType = ActionState<InputType, Label>;
