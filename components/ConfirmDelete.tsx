"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";

interface ConfirmDeleteProps {
  title: string;
  disabled?: boolean;
  onConfirm: () => void;
}

/** A delete button that needs a second click. */
const ConfirmDelete = ({ title, disabled, onConfirm }: ConfirmDeleteProps) => {
  const [isAsking, setIsAsking] = useState(false);
  return (
    <Button
      type="button"
      size="sm"
      variant={isAsking ? "destructive" : "ghost"}
      disabled={disabled}
      onBlur={() => setIsAsking(false)}
      onClick={() => (isAsking ? onConfirm() : setIsAsking(true))}
      className={isAsking ? undefined : "text-red-700 hover:bg-red-50 hover:text-red-700"}
    >
      {isAsking ? "Delete forever?" : "Delete"}
      <span className="sr-only"> {title}</span>
    </Button>
  );
};

export default ConfirmDelete;
