"use client";
import ActivityItem from "@/components/ActivityItem";
import { Skeleton } from "@/components/ui/skeleton";
import { AuditLog } from "@prisma/client";
import React from "react";

interface ActivityProps {
  items: AuditLog[];
}

const Activity = ({ items }: ActivityProps) => {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-neutral-900">Activity</h3>
      <ol className="space-y-4">
        {items.map((item) => (
          <ActivityItem key={item.id} data={item} />
        ))}
      </ol>
    </div>
  );
};

Activity.Skeleton = () => {
  return (
    <div>
      <Skeleton className="h-5 w-20 mb-3" />
      <Skeleton className="h-10 w-full" />
    </div>
  );
};

export default Activity;
