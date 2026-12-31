"use client";
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { CardDetails } from "@/types";
import CardDueDate from "./CardDueDate";
import CardLabels from "./CardLabels";
import CardMembers from "./CardMembers";

const Details = ({ data }: { data: CardDetails }) => {
  const rows = [
    { name: "Labels", content: <CardLabels data={data} /> },
    { name: "Members", content: <CardMembers data={data} /> },
    { name: "Due date", content: <CardDueDate data={data} /> },
  ];
  return (
    <dl className="space-y-2.5">
      {rows.map(({ name, content }) => (
        <div key={name} className="grid grid-cols-[5.5rem_1fr] items-start">
          <dt className="py-1 text-sm text-neutral-600">{name}</dt>
          <dd className="min-w-0">{content}</dd>
        </div>
      ))}
    </dl>
  );
};

Details.Skeleton = () => (
  <div className="space-y-2.5">
    <Skeleton className="h-7 w-52" />
    <Skeleton className="h-7 w-40" />
    <Skeleton className="h-7 w-48" />
  </div>
);

export default Details;
