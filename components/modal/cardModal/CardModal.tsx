"use client";
import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useCardModal } from "@/hooks/useCardModal";
import { fetcher } from "@/lib/fetcher";
import { CardDetails } from "@/types";
import { useQuery } from "@tanstack/react-query";
import Header from "./Header";
import Description from "./Description";
import Action from "./Action";
import { AuditLog } from "@prisma/client";
import Activity from "./Activity";
import Checklist from "./Checklist";
import Comments from "./Comments";
import Details from "./Details";

const CardModal = () => {
  const { isOpen, onClose, id } = useCardModal();
  const { data: cardData } = useQuery<CardDetails>({
    queryKey: ["card", id],
    queryFn: () => fetcher(`/api/card/${id}`),
    enabled: !!id,
  });

  const { data: autditData } = useQuery<AuditLog[]>({
    queryKey: ["card-logs", id],
    queryFn: () => fetcher(`/api/card/${id}/logs`),
    enabled: !!id,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="gap-6"
        aria-describedby={undefined}
        // Closing removes the title input, so blur it first to save its value.
        onPointerDownOutside={() =>
          (document.activeElement as HTMLElement | null)?.blur()
        }
      >
        <DialogTitle className="sr-only">
          {cardData?.title ?? "Card"}
        </DialogTitle>
        {!cardData ? <Header.Skeleton /> : <Header data={cardData} />}
        {!cardData ? <Details.Skeleton /> : <Details data={cardData} />}
        <div className="grid gap-8 md:grid-cols-[1fr_10rem]">
          <div className="min-w-0 space-y-8">
            {!cardData ? (
              <Description.Skeleton />
            ) : (
              <Description data={cardData} />
            )}
            {cardData && <Checklist data={cardData} />}
            {cardData && <Comments data={cardData} />}
            {!autditData ? (
              <Activity.Skeleton />
            ) : (
              <Activity items={autditData} />
            )}
          </div>
          {!cardData ? <Action.Skeleton /> : <Action data={cardData} />}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CardModal;
