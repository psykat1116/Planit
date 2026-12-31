import { CardLabel, ChecklistItem } from "@prisma/client";

/** Labels and checklist for a copied card. Members and comments stay behind. */
export const copyCardParts = (card: {
  labels: CardLabel[];
  checklist: ChecklistItem[];
}) => ({
  labels: { create: card.labels.map(({ labelId }) => ({ labelId })) },
  checklist: {
    create: card.checklist.map(({ title, isDone, order }) => ({
      title,
      isDone,
      order,
    })),
  },
});
