"use client";
import React from "react";
import { differenceInDays, format } from "date-fns";
import { CircleCheck, Clock } from "lucide-react";
import { useIsClient } from "usehooks-ts";
import { getDueStatus } from "@/lib/dueDate";
import { cn } from "@/lib/utils";

interface DueBadgeProps {
  dueDate: Date | string | null;
  isComplete: boolean;
  withTime?: boolean;
}

const looks = {
  done: { text: "Done", className: "bg-green-100 text-green-900" },
  overdue: { text: "Overdue", className: "bg-red-100 text-red-900" },
  soon: { text: "Due soon", className: "bg-amber-100 text-amber-900" },
  later: { text: "Due", className: "bg-neutral-100 text-neutral-700" },
};

const DueBadge = ({ dueDate, isComplete, withTime }: DueBadgeProps) => {
  // The server doesn't know the reader's time zone, so wait for the browser.
  const isClient = useIsClient();
  const status = getDueStatus({ dueDate, isComplete });
  if (!isClient || status === "none") return null;

  const { text, className } = looks[status];
  const Icon = status === "done" ? CircleCheck : Clock;
  const date = dueDate && new Date(dueDate);
  // The year only matters for dates that are far away.
  const isNear = date && Math.abs(differenceInDays(date, new Date())) < 180;
  const day = date && format(date, isNear ? "MMM d" : "MMM d, yyyy");

  return (
    <span
      className={cn(
        "inline-flex items-center gap-x-1 whitespace-nowrap rounded px-1.5 py-0.5 text-xs font-medium",
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {/* The colour already hints at this. The words make it clear. */}
      {status === "later" || (status === "done" && day) ? (
        <span className="sr-only">{text}</span>
      ) : (
        <span>{text}</span>
      )}
      {date && (
        <span>
          {day}
          {withTime && `, ${format(date, "h:mm a")}`}
        </span>
      )}
    </span>
  );
};

export default DueBadge;
