"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Archive, ArchiveRestore, MoreHorizontal, X } from "lucide-react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { useArchive } from "@/hooks/useArchive";
import ArchivedItems from "./ArchivedItems";

interface BoardOptionsProps {
  id: string;
  orgId: string;
}

const BoardOptions = ({ id, orgId }: BoardOptionsProps) => {
  const router = useRouter();
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const { archive, isLoading } = useArchive("board", () =>
    router.push(`/organization/${orgId}`)
  );

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <Button className="h-9 w-9 p-0" variant="transparent">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Board menu</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-60 p-1.5" side="bottom" align="end">
          <p className="px-2.5 py-2 text-sm font-medium text-neutral-900">
            Board actions
          </p>
          <PopoverClose asChild>
            <Button
              className="h-auto w-auto p-2 absolute top-1.5 right-1.5 text-neutral-600"
              variant="ghost"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </PopoverClose>
          <PopoverClose asChild>
            <Button
              variant="ghost"
              onClick={() => setIsArchiveOpen(true)}
              className="w-full h-9 px-2.5 justify-start font-normal"
            >
              <ArchiveRestore className="h-4 w-4 mr-2" />
              Archived items
            </Button>
          </PopoverClose>
          <Button
            variant="ghost"
            onClick={() => archive(id)}
            disabled={isLoading}
            className="w-full h-9 px-2.5 justify-start font-normal"
          >
            <Archive className="h-4 w-4 mr-2" />
            Archive board
          </Button>
        </PopoverContent>
      </Popover>
      <ArchivedItems
        boardId={id}
        isOpen={isArchiveOpen}
        onOpenChange={setIsArchiveOpen}
      />
    </>
  );
};

export default BoardOptions;
