import React from "react";
import { Label } from "@prisma/client";
import { getLabelColor } from "@/lib/labels";
import { cn } from "@/lib/utils";

interface LabelChipProps {
  label: Pick<Label, "name" | "color">;
  className?: string;
}

const LabelChip = ({ label, className }: LabelChipProps) => (
  <span
    className={cn(
      "inline-block max-w-full truncate rounded px-2 py-0.5 text-xs font-medium",
      getLabelColor(label.color).chip,
      className
    )}
  >
    {label.name}
  </span>
);

export default LabelChip;
