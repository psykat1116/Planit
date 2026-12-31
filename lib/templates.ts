import { LabelColor } from "./labels";

interface BoardTemplate {
  name: string;
  lists: string[];
  labels: { name: string; color: LabelColor }[];
}

export const boardTemplates = {
  blank: { name: "Blank board", lists: [], labels: [] },
  sprint: {
    name: "Sprint",
    lists: ["Backlog", "To do", "In progress", "In review", "Done"],
    labels: [
      { name: "Bug", color: "red" },
      { name: "Feature", color: "blue" },
      { name: "Urgent", color: "orange" },
    ],
  },
  hiring: {
    name: "Hiring",
    lists: ["Applied", "Screening", "Interview", "Offer", "Hired"],
    labels: [
      { name: "Strong yes", color: "green" },
      { name: "Maybe", color: "yellow" },
      { name: "Referral", color: "purple" },
    ],
  },
  content: {
    name: "Content plan",
    lists: ["Ideas", "Writing", "Editing", "Scheduled", "Published"],
    labels: [
      { name: "Blog", color: "blue" },
      { name: "Social", color: "teal" },
      { name: "Newsletter", color: "purple" },
    ],
  },
} satisfies Record<string, BoardTemplate>;

export type TemplateId = keyof typeof boardTemplates;

export const templateIds = Object.keys(boardTemplates) as [
  TemplateId,
  ...TemplateId[],
];
