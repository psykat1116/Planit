"use client";
import React, { useState } from "react";
import { addDays, format, set } from "date-fns";
import { Plus } from "lucide-react";
import { updateCard } from "@/actions/UpdateCard";
import DueBadge from "@/components/DueBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCardMutation } from "@/hooks/useCardMutation";
import { CardDetails } from "@/types";

/** Tomorrow at 5 pm. */
const getSuggestedDate = () =>
  set(addDays(new Date(), 1), { hours: 17, minutes: 0 });

const CardDueDate = ({ data }: { data: CardDetails }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate } = useCardMutation(
    data.id,
    updateCard,
    (card, { dueDate = card.dueDate, isComplete = card.isComplete }) => ({
      dueDate,
      isComplete,
    })
  );
  const target = { id: data.id, boardId: data.list.boardId };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get("dueDate") as string;
    // The input has no time zone, so this reads it in the user's own.
    mutate({ ...target, dueDate: new Date(value) });
    setIsOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <label className="flex h-7 cursor-pointer items-center gap-x-2 pr-1 text-sm">
        <input
          type="checkbox"
          className="h-4 w-4 accent-brand"
          checked={data.isComplete}
          onChange={(e) => mutate({ ...target, isComplete: e.target.checked })}
        />
        Done
      </label>
      {data.dueDate && (
        <DueBadge
          dueDate={data.dueDate}
          isComplete={data.isComplete}
          withTime
        />
      )}
      <Popover modal open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 font-normal text-neutral-700"
          >
            {!data.dueDate && <Plus className="mr-1 h-4 w-4" />}
            {data.dueDate ? "Edit" : "Add"}
            <span className="sr-only"> due date</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" collisionPadding={16} className="p-3">
          <form onSubmit={onSubmit} className="space-y-3">
            <label className="block space-y-2 text-sm font-semibold">
              <span>Due date</span>
              <Input
                type="datetime-local"
                name="dueDate"
                required
                max="9999-12-31T23:59"
                defaultValue={format(
                  data.dueDate ? new Date(data.dueDate) : getSuggestedDate(),
                  "yyyy-MM-dd'T'HH:mm"
                )}
                className="h-9 text-sm font-normal"
              />
            </label>
            <div className="flex gap-x-1">
              <Button type="submit" size="sm">
                Save
              </Button>
              {data.dueDate && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    mutate({ ...target, dueDate: null });
                    setIsOpen(false);
                  }}
                >
                  Remove
                </Button>
              )}
            </div>
          </form>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CardDueDate;
