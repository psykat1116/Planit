"use client";
import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { ListChecks, MessageSquare } from "lucide-react";
import DueBadge from "@/components/DueBadge";
import LabelChip from "@/components/LabelChip";
import PersonAvatar from "@/components/PersonAvatar";
import { useCardModal } from "@/hooks/useCardModal";
import { cn } from "@/lib/utils";
import { BoardCard } from "@/types";

interface CardItemProps {
  index: number;
  data: BoardCard;
  isDragDisabled: boolean;
}

const CardItem: React.FC<CardItemProps> = ({ index, data, isDragDisabled }) => {
  const { onOpen } = useCardModal();
  const { labels, members, checklist, dueDate, isComplete, _count } = data;
  const doneSteps = checklist.filter((item) => item.isDone).length;
  const hasFooter =
    dueDate ||
    isComplete ||
    checklist.length > 0 ||
    _count.comments > 0 ||
    members.length > 0;

  return (
    <Draggable
      draggableId={data.id}
      index={index}
      isDragDisabled={isDragDisabled}
    >
      {(provided, snapshot) => (
        <div
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          // Drag handles go away while filtering, but the card must stay usable.
          role="button"
          tabIndex={0}
          onClick={() => onOpen(data.id)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onOpen(data.id);
          }}
          ref={provided.innerRef}
          className="group cursor-pointer pb-2 focus-visible:outline-hidden"
        >
          <div
            className={cn(
              "rounded-lg border border-neutral-200 bg-white px-3 py-2.5 transition group-hover:border-neutral-400 group-focus-visible:border-brand group-focus-visible:ring-1 group-focus-visible:ring-brand",
              snapshot.isDragging &&
                "border-brand shadow-xl motion-safe:rotate-2 group-hover:border-brand"
            )}
          >
            {labels.length > 0 && (
              <div className="mb-1.5 flex flex-wrap gap-1">
                {labels.map(({ label }) => (
                  <LabelChip key={label.id} label={label} />
                ))}
              </div>
            )}
            <p className="line-clamp-3 text-sm font-medium text-neutral-900 wrap-break-word">
              {data.title}
            </p>
            {data.description && (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-600 wrap-break-word">
                {data.description}
              </p>
            )}
            {hasFooter && (
              <div className="mt-2 flex min-h-6 flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-neutral-600">
                <DueBadge dueDate={dueDate} isComplete={isComplete} />
                {checklist.length > 0 && (
                  <span
                    className={cn(
                      "flex items-center gap-x-1 tabular-nums",
                      doneSteps === checklist.length && "text-green-800"
                    )}
                  >
                    <ListChecks className="h-3.5 w-3.5" aria-hidden />
                    {doneSteps}/{checklist.length}
                    <span className="sr-only">steps done</span>
                  </span>
                )}
                {_count.comments > 0 && (
                  <span className="flex items-center gap-x-1 tabular-nums">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden />
                    {_count.comments}
                    <span className="sr-only">comments</span>
                  </span>
                )}
                {members.length > 0 && (
                  <span className="ml-auto flex -space-x-1.5">
                    {members.slice(0, 3).map((member) => (
                      <PersonAvatar
                        key={member.userId}
                        name={member.userName}
                        image={member.userImage}
                        className="h-6 w-6 ring-2 ring-white"
                      />
                    ))}
                    {members.length > 3 && (
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-neutral-200 px-1 font-medium text-neutral-800 ring-2 ring-white">
                        +{members.length - 3}
                      </span>
                    )}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default CardItem;
