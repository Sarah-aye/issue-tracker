import React from "react";
import { Badge } from "@radix-ui/themes";
import { Status } from "@prisma/client";

const statusMap: Record<
  Status,
  { label: string; color: "red" | "violet" | "green" }
> = {
  OPEN: { label: "Open", color: "green" },
  IN_PROGRESS: { label: "In_Progress", color: "violet" },
  CLOSED: { label: "Closed", color: "red" },
};

const StatusIssueBadge = ({ status }: { status: Status }) => {
  return (
    <div>
      <Badge color={statusMap[status].color}>{statusMap[status].label}</Badge>
    </div>
  );
};

export default StatusIssueBadge;
