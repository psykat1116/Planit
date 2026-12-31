import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { cn } from "@/lib/utils";

interface PersonAvatarProps {
  name: string;
  image: string;
  className?: string;
}

const PersonAvatar = ({ name, image, className }: PersonAvatarProps) => (
  <Avatar className={cn("h-7 w-7", className)} title={name}>
    <AvatarImage src={image} alt={name} />
    <AvatarFallback className="bg-neutral-200 text-xs font-medium text-neutral-800">
      <span aria-hidden>{name.charAt(0).toUpperCase()}</span>
      <span className="sr-only">{name}</span>
    </AvatarFallback>
  </Avatar>
);

export default PersonAvatar;
