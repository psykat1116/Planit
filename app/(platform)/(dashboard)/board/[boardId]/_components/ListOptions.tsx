"use client";
import React, { ElementRef, useRef } from "react";
import { List } from "@prisma/client";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Archive,
  CopyPlus,
  MoreHorizontal,
  SquarePlus,
  X,
} from "lucide-react";
import FormButton from "@/components/form/FormButton";
import { useAction } from "@/hooks/useAction";
import { useArchive } from "@/hooks/useArchive";
import { copyList } from "@/actions/CopyList";
import { toast } from "sonner";

interface ListOptionsProps {
  data: List;
  onAddCard: () => void;
}

const ListOptions: React.FC<ListOptionsProps> = ({ data, onAddCard }) => {
  const closeRef = useRef<ElementRef<"button">>(null);
  const { archive } = useArchive("list");
  const { execute: copyExecute } = useAction(copyList, {
    onSuccess: (d) => {
      toast.success(`List "${data.title}" copied successfully`);
      closeRef.current?.click();
    },
    onError: (e) => {
      toast.error(e);
    },
  });

  const handleArchive = () => archive(data.id);

  const handleCopy = () => {
    copyExecute({ id: data.id, boardId: data.boardId });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button className="h-auto w-auto p-2" variant="ghost">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">List menu</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-1.5" side="bottom" align="start">
        <div className="flex items-center w-full">
          <p className="px-2.5 py-2 text-sm font-medium text-neutral-900">
            List actions
          </p>
          <PopoverClose asChild ref={closeRef}>
            <Button
              className="h-auto w-auto p-2 absolute top-1.5 right-1.5 text-neutral-600"
              variant="ghost"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </PopoverClose>
        </div>
        <Button
          onClick={onAddCard}
          className="w-full h-9 px-2.5 justify-start font-normal text-sm"
          variant="ghost"
        >
          <>
            <SquarePlus className="h-4 w-4 mr-2" />
            Add card
          </>
        </Button>
        <form action={handleCopy}>
          <FormButton
            variant="ghost"
            className="w-full h-9 px-2.5 justify-start font-normal text-sm"
          >
            <CopyPlus className="h-4 w-4 mr-2" />
            Copy list
          </FormButton>
        </form>
        <form action={handleArchive}>
          <FormButton
            variant="ghost"
            className="w-full h-9 px-2.5 justify-start font-normal text-sm"
          >
            <Archive className="h-4 w-4 mr-2" />
            Archive list
          </FormButton>
        </form>
      </PopoverContent>
    </Popover>
  );
};

export default ListOptions;
