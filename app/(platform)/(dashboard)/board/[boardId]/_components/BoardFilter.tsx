"use client";
import React from "react";
import { Label } from "@prisma/client";
import { ListFilter, Search } from "lucide-react";
import LabelChip from "@/components/LabelChip";
import PersonAvatar from "@/components/PersonAvatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  CardFilter,
  countFilters,
  DueFilter,
  emptyFilter,
  isFiltering,
} from "@/lib/filterCards";
import { BoardCard } from "@/types";

interface BoardFilterProps {
  filter: CardFilter;
  onChange: (filter: CardFilter) => void;
  labels: Label[];
  members: BoardCard["members"];
  matchCount: number;
}

const dueOptions: { value: DueFilter; name: string }[] = [
  { value: "any", name: "Any date" },
  { value: "overdue", name: "Overdue" },
  { value: "week", name: "Due in the next 7 days" },
  { value: "none", name: "No due date" },
  { value: "done", name: "Done" },
];

const rowClassName =
  "flex min-h-9 cursor-pointer items-center gap-x-2.5 rounded-md px-2 py-1 text-sm text-neutral-900 hover:bg-neutral-100";

const toggle = (ids: string[], id: string) =>
  ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];

const BoardFilter = ({
  filter,
  onChange,
  labels,
  members,
  matchCount,
}: BoardFilterProps) => {
  const count = countFilters(filter);

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 pt-4 sm:px-6">
      <div className="relative min-w-0 flex-1 sm:max-w-64">
        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-neutral-500" />
        <Input
          type="search"
          value={filter.text}
          onChange={(e) => onChange({ ...filter, text: e.target.value })}
          placeholder="Search cards"
          aria-label="Search cards"
          className="h-9 pl-8 text-sm"
        />
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            <ListFilter className="mr-2 h-4 w-4" />
            Filter
            {count > 0 && (
              <span className="ml-2 rounded bg-brand/10 px-1.5 text-xs tabular-nums text-fuchsia-800">
                {count}
                <span className="sr-only"> on</span>
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          collisionPadding={16}
          className="max-h-(--radix-popover-content-available-height) w-72 space-y-4 overflow-y-auto p-3"
        >
          {labels.length > 0 && (
            <fieldset>
              <legend className="mb-1 px-2 text-sm font-semibold">Labels</legend>
              {labels.map((label) => (
                <label key={label.id} className={rowClassName}>
                  <input
                    type="checkbox"
                    className="h-4 w-4 shrink-0 accent-brand"
                    checked={filter.labelIds.includes(label.id)}
                    onChange={() =>
                      onChange({
                        ...filter,
                        labelIds: toggle(filter.labelIds, label.id),
                      })
                    }
                  />
                  <LabelChip label={label} />
                </label>
              ))}
            </fieldset>
          )}
          {members.length > 0 && (
            <fieldset>
              <legend className="mb-1 px-2 text-sm font-semibold">Members</legend>
              {members.map(({ userId, userName, userImage }) => (
                <label key={userId} className={rowClassName}>
                  <input
                    type="checkbox"
                    className="h-4 w-4 shrink-0 accent-brand"
                    checked={filter.memberIds.includes(userId)}
                    onChange={() =>
                      onChange({
                        ...filter,
                        memberIds: toggle(filter.memberIds, userId),
                      })
                    }
                  />
                  <span aria-hidden>
                    <PersonAvatar
                      name={userName}
                      image={userImage}
                      className="h-6 w-6"
                    />
                  </span>
                  <span className="truncate">{userName}</span>
                </label>
              ))}
            </fieldset>
          )}
          <fieldset>
            <legend className="mb-1 px-2 text-sm font-semibold">Due date</legend>
            {dueOptions.map(({ value, name }) => (
              <label key={value} className={rowClassName}>
                <input
                  type="radio"
                  name="due-filter"
                  className="h-4 w-4 shrink-0 accent-brand"
                  checked={filter.due === value}
                  onChange={() => onChange({ ...filter, due: value })}
                />
                {name}
              </label>
            ))}
          </fieldset>
        </PopoverContent>
      </Popover>
      {isFiltering(filter) && (
        <div className="flex items-center gap-x-1 text-sm text-neutral-600">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange(emptyFilter)}
          >
            Clear
          </Button>
          <p role="status">
            {matchCount} {matchCount === 1 ? "card" : "cards"} found. Clear to
            move cards.
          </p>
        </div>
      )}
    </div>
  );
};

export default BoardFilter;
