"use client";
import { copyCard } from "@/actions/CopyCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAction } from "@/hooks/useAction";
import { useArchive } from "@/hooks/useArchive";
import { useCardModal } from "@/hooks/useCardModal";
import { CardDetails } from "@/types";
import { Archive, Copy } from "lucide-react";
import { useParams } from "next/navigation";
import React from "react";
import { toast } from "sonner";

interface ActionProps {
  data: CardDetails;
}

const Action = ({ data }: ActionProps) => {
  const params = useParams();
  const { onClose } = useCardModal();

  const { execute: executeCopy, isLoading: isLoadingCopy } = useAction(
    copyCard,
    {
      onSuccess: (data) => {
        toast.success(`Card "${data.title}" created`);
        onClose();
      },
      onError: (error) => {
        toast.error(error);
      },
    }
  );

  const { archive, isLoading: isArchiving } = useArchive("card", onClose);

  const handleCopy = () => {
    executeCopy({ id: data.id, boardId: params.boardId as string });
  };

  return (
    <div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-neutral-900">Actions</h3>
        <div className="space-y-2">
          <Button
            onClick={handleCopy}
            disabled={isLoadingCopy || isArchiving}
            size="sm"
            variant="outline"
            className="w-full justify-start"
          >
            <Copy className="w-4 h-4 mr-2" />
            Copy card
          </Button>
          <Button
            disabled={isLoadingCopy || isArchiving}
            onClick={() => archive(data.id)}
            size="sm"
            variant="outline"
            className="w-full justify-start"
          >
            <Archive className="w-4 h-4 mr-2" />
            Archive card
          </Button>
        </div>
      </div>
    </div>
  );
};

Action.Skeleton = () => {
  return (
    <div className="space-y-2">
      <Skeleton className="w-20 h-5" />
      <Skeleton className="w-full h-9" />
      <Skeleton className="w-full h-9" />
    </div>
  );
};

export default Action;
