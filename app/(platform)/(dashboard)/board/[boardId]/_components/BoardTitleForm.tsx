"use client";
import { ElementRef, useRef, useState } from "react";
import { Board } from "@prisma/client";
import { Button } from "@/components/ui/button";
import FormInput from "@/components/form/FormInput";
import { updateBoard } from "@/actions/UpdateBoard";
import { useAction } from "@/hooks/useAction";
import { toast } from "sonner";

interface BoardTitleFormProps {
  data: Board;
}

const BoardTitleForm = ({ data }: BoardTitleFormProps) => {
  const { execute } = useAction(updateBoard, {
    onSuccess: (d) => {
      toast.success(`Renamed To "${d.title}"`);
      setTitle(d.title);
      disabledEditing();
    },
    onError: (error) => {
      toast.error(error);
    },
  });
  const formRef = useRef<ElementRef<"form">>(null);
  const inputRef = useRef<ElementRef<"input">>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(data.title);
  const disabledEditing = () => setIsEditing(false);
  const enableEditing = () => {
    setIsEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    });
  };

  const onSubmit = (formData: FormData) => {
    const title = formData.get("title") as string;
    execute({ title, id: data.id });
  };

  const onBlur = () => {
    formRef.current?.requestSubmit();
  };

  if (isEditing) {
    return (
      <form
        className="-ml-2 max-w-lg"
        ref={formRef}
        action={onSubmit}
      >
        <FormInput
          id="title"
          ref={inputRef}
          onBlur={onBlur}
          defaultValue={title}
          className="h-10 w-full max-w-lg border-white/60 bg-black/30 px-2 text-2xl font-bold tracking-tight text-white focus-visible:ring-white sm:text-3xl"
        />
      </form>
    );
  }

  return (
    <Button
      onClick={enableEditing}
      className="-ml-2 h-10 max-w-full justify-start px-2 text-2xl font-bold tracking-tight sm:text-3xl"
      variant="transparent"
    >
      <span className="truncate">{title}</span>
    </Button>
  );
};

export default BoardTitleForm;
