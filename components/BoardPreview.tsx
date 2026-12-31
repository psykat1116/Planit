import React from "react";
import { cn } from "@/lib/utils";

const lists = [
  {
    title: "To do",
    cards: ["Write launch post", "Book user interviews", "Plan next sprint"],
  },
  { title: "Doing", cards: ["Design onboarding", "Fix login redirect"] },
  { title: "Done", cards: ["Set up workspace"] },
];

const movingCard = "Design onboarding";

interface BoardPreviewProps {
  listClassName?: string;
}

/** Decorative copy of a Planit board, styled like the real lists and cards. */
const BoardPreview = ({ listClassName }: BoardPreviewProps) => {
  return (
    <div aria-hidden="true" className="flex items-start gap-x-3 select-none">
      {lists.map((list) => (
        <div
          key={list.title}
          className={cn(
            "w-52 shrink-0 rounded-md bg-[#f1f1f4] p-2 shadow-md",
            listClassName
          )}
        >
          <p className="px-2 py-1.5 text-sm font-semibold text-neutral-800">
            {list.title}
          </p>
          <div className="space-y-2">
            {list.cards.map((card) => (
              <div
                key={card}
                className={cn(
                  "truncate rounded-md border-2 border-transparent bg-white px-3 py-2 text-sm text-neutral-800 shadow-xs",
                  card === movingCard &&
                    "-translate-x-5 -rotate-3 border-brand shadow-lg"
                )}
              >
                {card}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BoardPreview;
