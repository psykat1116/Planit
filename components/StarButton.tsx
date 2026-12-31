"use client";
import React, { startTransition, useOptimistic } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { setBoardStar } from "@/actions/SetBoardStar";
import { cn } from "@/lib/utils";

interface StarButtonProps {
  boardId: string;
  title: string;
  starred: boolean;
  className?: string;
}

const StarButton = ({ boardId, title, starred, className }: StarButtonProps) => {
  const [isStarred, setIsStarred] = useOptimistic(starred);

  const onClick = () =>
    startTransition(async () => {
      setIsStarred(!isStarred);
      const { error } = await setBoardStar({ boardId, starred: !isStarred });
      if (error) toast.error(error);
    });

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isStarred}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-md text-white transition-colors focus-visible:outline-2 focus-visible:outline-white",
        className
      )}
    >
      <Star className={cn("h-4 w-4", isStarred && "fill-yellow-400 text-yellow-400")} />
      <span className="sr-only">Star {title}</span>
    </button>
  );
};

export default StarButton;
