"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import { createChecklistItem } from "@/actions/CreateChecklistItem";
import { deleteChecklistItem } from "@/actions/DeleteChecklistItem";
import { updateChecklistItem } from "@/actions/UpdateChecklistItem";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCardMutation } from "@/hooks/useCardMutation";
import { cn } from "@/lib/utils";
import { CardDetails } from "@/types";

const Checklist = ({ data }: { data: CardDetails }) => {
  const [title, setTitle] = useState("");
  const items = data.checklist;
  const done = items.filter((item) => item.isDone).length;

  const add = useCardMutation(data.id, createChecklistItem);
  const update = useCardMutation(
    data.id,
    updateChecklistItem,
    (card, { id, isDone }) => ({
      checklist: card.checklist.map((item) =>
        item.id === id ? { ...item, isDone } : item
      ),
    })
  );
  const remove = useCardMutation(
    data.id,
    deleteChecklistItem,
    (card, { id }) => ({
      checklist: card.checklist.filter((item) => item.id !== id),
    })
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || add.isPending) return;
    add.mutate({ cardId: data.id, title }, { onSuccess: () => setTitle("") });
  };

  return (
    <section>
      <div className="mb-2 flex items-baseline justify-between gap-x-4">
        <h3 className="text-sm font-semibold text-neutral-900">Checklist</h3>
        {items.length > 0 && (
          <p className="text-sm tabular-nums text-neutral-600">
            {done} of {items.length} done
          </p>
        )}
      </div>
      {items.length > 0 && (
        <>
          <div className="h-1.5 overflow-hidden rounded-full bg-neutral-200">
            <div
              style={{ transform: `scaleX(${done / items.length})` }}
              className="h-full origin-left rounded-full bg-brand transition-transform motion-reduce:transition-none"
            />
          </div>
          <ul className="mt-2">
            {items.map((item) => (
              <li key={item.id} className="flex items-start gap-x-1">
                <label className="flex min-h-9 min-w-0 flex-1 cursor-pointer items-start gap-x-2.5 rounded-md px-1.5 py-2 text-sm hover:bg-neutral-100">
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
                    checked={item.isDone}
                    onChange={(e) =>
                      update.mutate({ id: item.id, isDone: e.target.checked })
                    }
                  />
                  <span
                    className={cn(
                      "min-w-0 wrap-break-word",
                      item.isDone && "text-neutral-600 line-through"
                    )}
                  >
                    {item.title}
                  </span>
                </label>
                <Button
                  variant="ghost"
                  className="h-9 w-9 shrink-0 p-0 text-neutral-600"
                  onClick={() => remove.mutate({ id: item.id })}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Remove {item.title}</span>
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
      <form onSubmit={onSubmit} className="mt-2 flex gap-x-2">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={200}
          placeholder="Add a step"
          aria-label="Add a step"
          className="h-9 text-sm"
        />
        <Button
          type="submit"
          size="sm"
          variant="outline"
          disabled={!title.trim() || add.isPending}
        >
          Add
        </Button>
      </form>
    </section>
  );
};

export default Checklist;
