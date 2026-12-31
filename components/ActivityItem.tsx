import React from "react";
import { AuditLog } from "@prisma/client";
import { generateMessage } from "@/lib/generateMessage";
import { Avatar, AvatarImage } from "./ui/avatar";
import { format } from "date-fns";

interface ActivityItemProps {
  data: AuditLog;
}

const ActivityItem = ({ data }: ActivityItemProps) => {
  return (
    <li className="flex items-start gap-x-3">
      <Avatar className="h-8 w-8 bg-neutral-200">
        <AvatarImage src={data.userImage} alt="" />
      </Avatar>
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm text-neutral-600 wrap-break-word">
          <span className="font-medium text-neutral-900">{data.userName}</span>{" "}
          {generateMessage(data)}
        </p>
        <p className="text-xs text-neutral-500">
          {format(new Date(data.createdAt), "MMM d, yyyy 'at' h:mm a")}
        </p>
      </div>
    </li>
  );
};

export default ActivityItem;
