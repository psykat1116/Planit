"use client";
import React, { useState } from "react";
import { Label } from "@prisma/client";
import { Pencil, Plus } from "lucide-react";
import { deleteLabel } from "@/actions/DeleteLabel";
import { saveLabel } from "@/actions/SaveLabel";
import { setCardLabel } from "@/actions/SetCardLabel";
import ConfirmDelete from "@/components/ConfirmDelete";
import LabelChip from "@/components/LabelChip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useCardMutation } from "@/hooks/useCardMutation";
import { LabelColor, labelColorKeys, labelColors } from "@/lib/labels";
import { cn } from "@/lib/utils";
import { CardDetails } from "@/types";

interface LabelFormProps {
  card: CardDetails;
  /** Leave out to make a new label. */
  label?: Label;
  onDone: () => void;
}

const LabelForm = ({ card, label, onDone }: LabelFormProps) => {
  const [name, setName] = useState(label?.name ?? "");
  const [color, setColor] = useState<LabelColor>(
    (label?.color as LabelColor) ?? "green"
  );
  const save = useCardMutation(card.id, saveLabel);
  const remove = useCardMutation(card.id, deleteLabel);
  const isBusy = save.isPending || remove.isPending;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    save.mutate(
      {
        id: label?.id,
        boardId: card.list.boardId,
        cardId: label ? undefined : card.id,
        name,
        color,
      },
      { onSuccess: onDone }
    );
  };

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <p className="text-sm font-semibold">
        {label ? "Edit label" : "New label"}
      </p>
      <Input
        autoFocus
        aria-label="Label name"
        placeholder="Name"
        maxLength={30}
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="h-9 text-sm"
      />
      <fieldset className="grid grid-cols-4 gap-2">
        <legend className="sr-only">Colour</legend>
        {labelColorKeys.map((key) => (
          <label key={key} title={labelColors[key].name}>
            <input
              type="radio"
              name="label-color"
              className="peer sr-only"
              checked={color === key}
              onChange={() => setColor(key)}
            />
            <span
              className={cn(
                "block h-8 cursor-pointer rounded-md ring-neutral-900 ring-offset-2 peer-checked:ring-2 peer-focus-visible:ring-2 peer-focus-visible:ring-brand",
                labelColors[key].dot
              )}
            />
            <span className="sr-only">{labelColors[key].name}</span>
          </label>
        ))}
      </fieldset>
      <div className="flex items-center gap-x-1">
        <Button type="submit" size="sm" disabled={isBusy || !name.trim()}>
          Save
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        {label && (
          <div className="ml-auto">
            <ConfirmDelete
              title={label.name}
              disabled={isBusy}
              onConfirm={() =>
                remove.mutate({ id: label.id }, { onSuccess: onDone })
              }
            />
          </div>
        )}
      </div>
    </form>
  );
};

const CardLabels = ({ data }: { data: CardDetails }) => {
  // A label is being edited, or "new" while making one.
  const [editing, setEditing] = useState<Label | "new" | null>(null);
  const boardLabels = data.list.board.labels;
  const selected = data.labels.map(({ labelId }) => labelId);

  const { mutate } = useCardMutation(
    data.id,
    setCardLabel,
    (card, { cardId, labelId, on }) => {
      const label = boardLabels.find(({ id }) => id === labelId);
      const others = card.labels.filter((item) => item.labelId !== labelId);
      return {
        labels: on && label ? [...others, { cardId, labelId, label }] : others,
      };
    }
  );

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {data.labels.map(({ label }) => (
        <LabelChip key={label.id} label={label} className="py-1" />
      ))}
      <Popover modal onOpenChange={() => setEditing(null)}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 font-normal text-neutral-700"
          >
            {data.labels.length === 0 && <Plus className="mr-1 h-4 w-4" />}
            {data.labels.length ? "Edit" : "Add"}
            <span className="sr-only"> labels</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          collisionPadding={16}
          className="max-h-(--radix-popover-content-available-height) w-72 overflow-y-auto p-3"
        >
          {editing ? (
            <LabelForm
              card={data}
              label={editing === "new" ? undefined : editing}
              onDone={() => setEditing(null)}
            />
          ) : (
            <>
              <p className="mb-2 text-sm font-semibold">Labels</p>
              {boardLabels.length === 0 && (
                <p className="mb-2 text-sm text-neutral-600">
                  This board has no labels yet.
                </p>
              )}
              <ul>
                {boardLabels.map((label) => (
                  <li key={label.id} className="flex items-center gap-x-1">
                    <label className="flex min-h-9 min-w-0 flex-1 cursor-pointer items-center gap-x-2.5 rounded-md px-1.5 hover:bg-neutral-100">
                      <input
                        type="checkbox"
                        className="h-4 w-4 shrink-0 accent-brand"
                        checked={selected.includes(label.id)}
                        onChange={(e) =>
                          mutate({
                            cardId: data.id,
                            labelId: label.id,
                            on: e.target.checked,
                          })
                        }
                      />
                      <LabelChip label={label} />
                    </label>
                    <Button
                      variant="ghost"
                      className="h-9 w-9 p-0 text-neutral-600"
                      onClick={() => setEditing(label)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span className="sr-only">Edit {label.name}</span>
                    </Button>
                  </li>
                ))}
              </ul>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-full"
                onClick={() => setEditing("new")}
              >
                New label
              </Button>
            </>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default CardLabels;
