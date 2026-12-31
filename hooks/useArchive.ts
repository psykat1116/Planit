"use client";
import { useState } from "react";
import { toast } from "sonner";
import { setArchived } from "@/actions/SetArchived";

type ArchiveType = "board" | "list" | "card";

const names = { board: "Board", list: "List", card: "Card" };

/** Archives or restores an item. Archiving offers an undo button. */
export const useArchive = (type: ArchiveType, onSuccess?: () => void) => {
  const [isLoading, setIsLoading] = useState(false);

  const run = async (id: string, archived: boolean) => {
    setIsLoading(true);
    try {
      const { data, error } = await setArchived({ type, id, archived });
      if (!data) {
        toast.error(error ?? "Something went wrong");
        return;
      }
      toast.success(
        `${names[type]} "${data.title}" ${archived ? "archived" : "restored"}`,
        archived
          ? { action: { label: "Undo", onClick: () => run(id, false) } }
          : undefined
      );
      if (archived) onSuccess?.();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    archive: (id: string) => run(id, true),
    restore: (id: string) => run(id, false),
    isLoading,
  };
};
