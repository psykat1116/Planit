"use client";
import React, { ElementRef, useRef, useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverClose,
} from "@/components/ui/popover";
import { useAction } from "@/hooks/useAction";
import FormButton from "./FormButton";
import FormInput from "./FormInput";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { X } from "lucide-react";
import { boardTemplates, TemplateId, templateIds } from "@/lib/templates";
import { createBoard } from "@/actions/CreateBoard";
import { toast } from "sonner";
import FormPicker from "./FormPicker";
import { useRouter } from "next/navigation";
import { useSubscriptionModal } from "@/hooks/useSubscriptionModal";

interface FormPopoverProps {
  children: React.ReactNode;
  side?: "left" | "right" | "top" | "bottom";
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

const FormPopover = ({
  children,
  side = "bottom",
  align,
  sideOffset = 0,
}: FormPopoverProps) => {
  const router = useRouter();
  const closeRef = useRef<ElementRef<"button">>(null);
  const { onOpen } = useSubscriptionModal();
  const [template, setTemplate] = useState<TemplateId>("blank");
  const { lists } = boardTemplates[template];

  const { execute, fieldErrors } = useAction(createBoard, {
    onSuccess: (data) => {
      toast.success("Board created successfully");
      closeRef.current?.click();
      router.push(`/board/${data.id}`);
    },
    onError: (error) => {
      toast.error("Error creating board");
      onOpen();
    },
  });

  const onSubmit = async (formData: FormData) => {
    const title = formData.get("title") as string;
    const image = formData.get("image") as string;
    await execute({ title, image, template });
  };

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={16}
        className="w-80"
      >
        <p className="pb-4 text-base font-semibold text-brand-ink">New board</p>
        <PopoverClose asChild>
          <Button
            ref={closeRef}
            variant="ghost"
            className="h-auto w-auto p-2 absolute top-2.5 right-2.5 text-neutral-600"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </PopoverClose>
        <form action={onSubmit} className="space-y-4">
          <div className="space-y-4">
            <FormPicker id="image" errors={fieldErrors} />
            <FormInput
              id="title"
              label="Board title"
              type="text"
              errors={fieldErrors}
            />
            <div className="space-y-1">
              <Label
                htmlFor="template"
                className="text-sm font-medium text-neutral-800"
              >
                Start from
              </Label>
              <select
                id="template"
                value={template}
                onChange={(e) => setTemplate(e.target.value as TemplateId)}
                className="h-9 w-full rounded-md border border-input bg-white px-2 text-sm focus-visible:outline-2 focus-visible:outline-brand"
              >
                {templateIds.map((id) => (
                  <option key={id} value={id}>
                    {boardTemplates[id].name}
                  </option>
                ))}
              </select>
              {lists.length > 0 && (
                <p className="pt-1 text-xs text-neutral-600">
                  Lists: {lists.join(", ")}
                </p>
              )}
            </div>
          </div>
          <FormButton className="w-full">Create board</FormButton>
        </form>
      </PopoverContent>
    </Popover>
  );
};

export default FormPopover;
