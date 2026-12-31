"use client";
import React from "react";
import { Board } from "@prisma/client";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { deleteBoard } from "@/actions/DeleteBoard";
import ConfirmDelete from "@/components/ConfirmDelete";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { useArchive } from "@/hooks/useArchive";

type ArchivedBoard = Pick<Board, "id" | "title" | "imageThumbUrl">;

const Row = ({ board }: { board: ArchivedBoard }) => {
  const { restore, isLoading: isRestoring } = useArchive("board");
  const { execute, isLoading: isDeleting } = useAction(deleteBoard, {
    onSuccess: () => {
      toast.success(`Board "${board.title}" deleted`);
    },
    onError: (error) => {
      toast.error(error);
    },
  });
  const isBusy = isRestoring || isDeleting;

  return (
    <li className="flex items-center gap-x-3 py-2.5">
      <div
        style={{ backgroundImage: `url(${board.imageThumbUrl})` }}
        className="h-9 w-14 shrink-0 rounded bg-brand-ink bg-cover bg-center"
      />
      <p className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900 capitalize">
        {board.title}
      </p>
      <Button
        size="sm"
        variant="outline"
        disabled={isBusy}
        onClick={() => restore(board.id)}
      >
        Restore
        <span className="sr-only"> {board.title}</span>
      </Button>
      <ConfirmDelete
        title={board.title}
        disabled={isBusy}
        onConfirm={() => execute({ id: board.id })}
      />
    </li>
  );
};

interface ArchivedBoardsProps {
  boards: ArchivedBoard[];
  isPro: boolean;
}

const ArchivedBoards = ({ boards, isPro }: ArchivedBoardsProps) => {
  if (!boards.length) return null;
  return (
    <details className="group mt-10">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-x-1.5 rounded-md text-sm font-medium text-neutral-700 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
        <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" />
        Archived boards
        <span className="tabular-nums text-neutral-600">{boards.length}</span>
      </summary>
      {!isPro && (
        <p className="mt-2 text-sm text-neutral-600">
          Archived boards still count towards your free boards. Delete one to
          free up its place.
        </p>
      )}
      <ul className="mt-2 divide-y">
        {boards.map((board) => (
          <Row key={board.id} board={board} />
        ))}
      </ul>
    </details>
  );
};

export default ArchivedBoards;
