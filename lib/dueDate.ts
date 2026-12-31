import { addDays, isPast } from "date-fns";

export type DueStatus = "done" | "overdue" | "soon" | "later" | "none";

interface DueCard {
  dueDate: Date | string | null;
  isComplete: boolean;
}

/** "soon" means within the next 24 hours. */
export const getDueStatus = ({ dueDate, isComplete }: DueCard): DueStatus => {
  if (isComplete) return "done";
  if (!dueDate) return "none";
  if (isPast(new Date(dueDate))) return "overdue";
  return new Date(dueDate) <= addDays(new Date(), 1) ? "soon" : "later";
};
