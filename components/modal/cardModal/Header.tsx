"use client";
import { updateCard } from "@/actions/UpdateCard";
import FormInput from "@/components/form/FormInput";
import { Skeleton } from "@/components/ui/skeleton";
import { useAction } from "@/hooks/useAction";
import { CardDetails } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { ElementRef, useRef, useState } from "react";
import { toast } from "sonner";

interface HeaderProps {
  data: CardDetails;
}

const Header = ({ data }: HeaderProps) => {
  const params = useParams();
  const inputRef = useRef<ElementRef<"input">>(null);
  const queryClient = useQueryClient();
  const [title, setTitle] = useState(data.title);
  const { execute, fieldErrors } = useAction(updateCard, {
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["card", data.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["card-logs", data.id],
      });
      toast.success(`Card Renamed To "${data.title}"`);
      setTitle(data.title);
    },
    onError: (error) => {
      toast.error(error);
    },
  });

  const onBlur = () => {
    inputRef.current?.form?.requestSubmit();
  };

  const onSubmit = async (formData: FormData) => {
    const title = formData.get("title") as string;
    if (title === data.title) return;
    await execute({
      id: data.id,
      boardId: params.boardId as string,
      title,
    });
  };

  return (
    <div className="w-full pr-8">
      <div>
        <form action={onSubmit}>
          <FormInput
            ref={inputRef}
            onBlur={onBlur}
            id="title"
            defaultValue={title}
            errors={fieldErrors}
            className="h-9 font-semibold text-xl px-2 -ml-2 text-brand-ink bg-transparent border-transparent hover:border-input focus-visible:bg-white focus-visible:border-input mb-0.5 truncate"
          />
        </form>
        <p className="text-sm text-neutral-600">
          In list{" "}
          <span className="font-medium text-neutral-900">{data.list.title}</span>
        </p>
      </div>
    </div>
  );
};

Header.Skeleton = () => {
  return (
    <div>
      <Skeleton className="w-48 h-8 mb-2" />
      <Skeleton className="w-24 h-4" />
    </div>
  );
};

export default Header;
