"use client";
import { updateCard } from "@/actions/UpdateCard";
import FormButton from "@/components/form/FormButton";
import FormTextarea from "@/components/form/FormTextarea";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAction } from "@/hooks/useAction";
import { CardDetails } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import React, { ElementRef, useRef, useState } from "react";
import { toast } from "sonner";
import { useEventListener, useOnClickOutside } from "usehooks-ts";

interface DescriptionProps {
  data: CardDetails;
}

const Description = ({ data }: DescriptionProps) => {
  const params = useParams();
  const queryClient = useQueryClient();
  const formRef = useRef<ElementRef<"form">>(null);
  const textareaRef = useRef<ElementRef<"textarea">>(null);
  const [isEditing, setIsEditing] = useState(false);
  const { execute, fieldErrors } = useAction(updateCard, {
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["card", data.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["card-logs", data.id],
      });
      toast.success(`Card "${data.title}" Updated`);
      DisableEditing();
    },
    onError: (error) => {
      toast.error(error);
    },
  });

  const EnableEditing = () => {
    setIsEditing(true);
    setTimeout(() => {
      textareaRef.current?.focus();
    });
  };

  const DisableEditing = () => {
    setIsEditing(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      DisableEditing();
    }
  };

  useEventListener("keydown", onKeyDown);
  useOnClickOutside(formRef as React.RefObject<HTMLElement>, DisableEditing);

  const onSubmit = (formData: FormData) => {
    const description = formData.get("description") as string;
    if (description === data.description) return;
    execute({
      id: data.id,
      boardId: params.boardId as string,
      description,
    });
  };

  return (
    <div>
      <div>
        <h3 className="mb-2 text-sm font-semibold text-neutral-900">
          Description
        </h3>
        {isEditing ? (
          <form ref={formRef} className="space-y-2" action={onSubmit}>
            <FormTextarea
              id="description"
              className="w-full mt-2"
              placeholder="Add a more detailed description"
              defaultValue={data.description || undefined}
              ref={textareaRef}
              errors={fieldErrors}
            />
            <div className="space-x-2">
              <FormButton>Save</FormButton>
              <Button
                type="button"
                size="sm"
                onClick={DisableEditing}
                variant="ghost"
              >
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div
            className="min-h-24 rounded-md bg-neutral-100 px-3.5 py-3 text-sm text-neutral-800 whitespace-pre-wrap wrap-break-word transition-colors hover:bg-neutral-200/70"
            role="button"
            onClick={EnableEditing}
          >
            {data.description || "Add a more detailed description..."}
          </div>
        )}
      </div>
    </div>
  );
};

Description.Skeleton = () => {
  return (
    <div>
      <Skeleton className="h-5 w-24 mb-2" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
};

export default Description;
