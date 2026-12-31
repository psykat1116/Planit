import ActivityItem from "@/components/ActivityItem";
import { Skeleton } from "@/components/ui/skeleton";
import { db } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";

const ActivityList = async () => {
  const { orgId } = await auth();
  if (!orgId) {
    return redirect("/select-org");
  }

  const auditLogs = await db.auditLog.findMany({
    where: {
      orgId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (auditLogs.length === 0) {
    return (
      <p className="mt-4 text-sm text-neutral-600">
        Nothing here yet. Changes to boards, lists and cards will show up here.
      </p>
    );
  }

  return (
    <ol className="mt-2 divide-y divide-neutral-200 *:py-4">
      {auditLogs.map((log) => (
        <ActivityItem key={log.id} data={log} />
      ))}
    </ol>
  );
};

ActivityList.Skeleton = () => {
  return (
    <div className="mt-2 divide-y divide-neutral-200">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="flex items-start gap-x-3 py-4">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/5" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityList;
