import { z } from "zod";
import { Comment } from "@prisma/client";
import { ActionState } from "@/lib/CreateSafeAction";
import { CreateComment } from "./schema";

export type InputType = z.infer<typeof CreateComment>;
export type ReturnType = ActionState<InputType, Comment>;
