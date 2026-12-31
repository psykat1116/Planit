"use client";
import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteCard } from "@/actions/DeleteCard";
import { deleteList } from "@/actions/DeleteList";
import ConfirmDelete from "@/components/ConfirmDelete";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useAction } from "@/hooks/useAction";
import { useArchive } from "@/hooks/useArchive";
import { fetcher } from "@/lib/fetcher";

interface ArchivedItemsProps {
  boardId: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

interface Archive {
  lists: { id: string; title: string }[];
  cards: { id: string; title: string; list: { title: string } }[];
}

interface RowProps {
  type: "list" | "card";
  id: string;
  title: string;
  note?: string;
  boardId: string;
  onChanged: () => Promise<void>;
}

const Row = ({ type, id, title, note, boardId, onChanged }: RowProps) => {
  const { restore, isLoading: isRestoring } = useArchive(type);
  const { execute, isLoading: isDeleting } = useAction<
    { id: string; boardId: string },
    { title: string }
  >(
    type === "list" ? deleteList : deleteCard,
    {
      onSuccess: () => {
        toast.success(`"${title}" deleted`);
        onChanged();
      },
      onError: (error) => {
        toast.error(error);
      },
    }
  );
  const isBusy = isRestoring || isDeleting;

  return (
    <li className="flex items-center gap-x-2 py-2">
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-neutral-900">{title}</p>
        {note && <p className="truncate text-xs text-neutral-600">{note}</p>}
      </div>
      <Button
        size="sm"
        variant="outline"
        disabled={isBusy}
        onClick={() => restore(id).then(onChanged)}
      >
        Restore
        <span className="sr-only"> {title}</span>
      </Button>
      <ConfirmDelete
        title={title}
        disabled={isBusy}
        onConfirm={() => execute({ id, boardId })}
      />
    </li>
  );
};

const ArchivedItems = ({
  boardId,
  isOpen,
  onOpenChange,
}: ArchivedItemsProps) => {
  const queryClient = useQueryClient();
  const { data, isError } = useQuery<Archive>({
    queryKey: ["archive", boardId],
    queryFn: () => fetcher(`/api/board/${boardId}/archive`),
    enabled: isOpen,
    staleTime: 0,
  });
  const onChanged = () =>
    queryClient.invalidateQueries({ queryKey: ["archive", boardId] });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogTitle>Archived items</DialogTitle>
        <DialogDescription>
          Restore a list or card, or delete it for good.
        </DialogDescription>
        {isError ? (
          <p className="text-sm text-red-700">
            Couldn&apos;t load the archive. Close this and try again.
          </p>
        ) : !data ? (
          <Skeleton className="h-24 w-full" />
        ) : data.lists.length + data.cards.length === 0 ? (
          <p className="py-6 text-center text-sm text-neutral-600">
            Nothing is archived on this board.
          </p>
        ) : (
          <div className="space-y-5">
            {data.lists.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold">Lists</h3>
                <ul className="divide-y">
                  {data.lists.map((list) => (
                    <Row
                      key={list.id}
                      type="list"
                      boardId={boardId}
                      onChanged={onChanged}
                      id={list.id}
                      title={list.title}
                      note="With all its cards"
                    />
                  ))}
                </ul>
              </section>
            )}
            {data.cards.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold">Cards</h3>
                <ul className="divide-y">
                  {data.cards.map((card) => (
                    <Row
                      key={card.id}
                      type="card"
                      boardId={boardId}
                      onChanged={onChanged}
                      id={card.id}
                      title={card.title}
                      note={`In list ${card.list.title}`}
                    />
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ArchivedItems;
