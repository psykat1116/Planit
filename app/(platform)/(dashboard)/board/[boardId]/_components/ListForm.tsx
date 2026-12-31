"use client";
import React, { useState, useRef, ElementRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Plus} from "lucide-react";
import ListWrapper from "./ListWrapper";
import FormInput from "@/components/form/FormInput";
import FormButton from "@/components/form/FormButton";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/useAction";
import { createList } from "@/actions/CreateList";
import { useEventListener, useOnClickOutside } from "usehooks-ts";
import { toast } from "sonner";

const ListForm = () => {
  const router = useRouter();
  const params = useParams();
  const { execute, fieldErrors } = useAction(createList, {
    onSuccess: (data) => {
      toast.success("List created successfully");
      DisableEditing();
      router.refresh();
    },
    onError: (error) => {
      toast.error(error);
    },
  });
  const formRef = useRef<ElementRef<"form">>(null);
  const inputRef = useRef<ElementRef<"input">>(null);

  const [isEditing, setIsEditing] = useState(false);

  const EnableEditing = () => {
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const DisableEditing = () => setIsEditing(false);
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      DisableEditing();
    }
  };

  useEventListener("keydown", onKeyDown);
  useOnClickOutside(formRef as React.RefObject<HTMLElement>, DisableEditing);

  const onSubmit = async (formData: FormData) => {
    const title = formData.get("title") as string;
    const boardId = params.boardId as string;

    execute({ title, boardId });
  };

  if (isEditing) {
    return (
      <ListWrapper>
        <form
          action={onSubmit}
          ref={formRef}
          className="w-full p-3 rounded-xl bg-[#f1f1f4] space-y-4"
        >
          <FormInput
            ref={inputRef}
            id="title"
            errors={fieldErrors}
            className="text-sm px-2 py-4 font-medium focus-visible:ring-0 focus-visible:ring-offset-0 ring-0 focus:ring-0 outline-hidden shadow-xs transition"
            placeholder="Enter list title"
          />
          <div className="flex items-center gap-x-1">
            <FormButton>Add list</FormButton>
            <Button
              onClick={DisableEditing}
              size="sm"
              variant="outline"
              className="flex items-center"
            >
              Cancel
            </Button>
          </div>
        </form>
      </ListWrapper>
    );
  }

  return (
    <ListWrapper>
      <button
        type="button"
        className="flex h-12 w-full items-center rounded-xl border border-dashed border-neutral-400 px-3 text-sm font-medium text-neutral-700 transition-colors hover:border-brand hover:bg-brand/5 hover:text-fuchsia-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        onClick={EnableEditing}
      >
        <Plus className="h-4 w-4 mr-2" />
        Add a list
      </button>
    </ListWrapper>
  );
};

export default ListForm;
