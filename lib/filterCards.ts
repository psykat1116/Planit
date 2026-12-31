import { addDays } from "date-fns";
import { BoardCard } from "@/types";
import { getDueStatus } from "./dueDate";

export type DueFilter = "any" | "overdue" | "week" | "none" | "done";

export interface CardFilter {
  text: string;
  labelIds: string[];
  memberIds: string[];
  due: DueFilter;
}

export const emptyFilter: CardFilter = {
  text: "",
  labelIds: [],
  memberIds: [],
  due: "any",
};

export const countFilters = ({ labelIds, memberIds, due }: CardFilter) =>
  labelIds.length + memberIds.length + (due === "any" ? 0 : 1);

export const isFiltering = (filter: CardFilter) =>
  filter.text.trim() !== "" || countFilters(filter) > 0;

const matchesDue = (card: BoardCard, due: DueFilter) => {
  if (due === "any") return true;
  if (due === "done") return card.isComplete;
  if (card.isComplete) return false;
  if (due === "none") return !card.dueDate;
  const status = getDueStatus(card);
  if (due === "overdue") return status === "overdue";
  return (
    (status === "soon" || status === "later") &&
    new Date(card.dueDate!) <= addDays(new Date(), 7)
  );
};

/** A card must match every group, and any one choice inside a group. */
export const matchesFilter = (card: BoardCard, filter: CardFilter) => {
  const text = filter.text.trim().toLowerCase();
  return (
    (!text ||
      card.title.toLowerCase().includes(text) ||
      !!card.description?.toLowerCase().includes(text)) &&
    (!filter.labelIds.length ||
      card.labels.some(({ labelId }) => filter.labelIds.includes(labelId))) &&
    (!filter.memberIds.length ||
      card.members.some(({ userId }) => filter.memberIds.includes(userId))) &&
    matchesDue(card, filter.due)
  );
};
