"use client";

import { StatusBadge } from "@/components/shared/status-badge";
import { ISSUE_STATUS_COLORS } from "@/lib/constants";
import type { IssueStatus } from "@/lib/types";

interface IssueStatusBadgeProps {
  status: IssueStatus;
  className?: string;
}

const STATUS_LABELS: Record<IssueStatus, string> = {
  received: "Received",
  accepted: "Accepted",
  deferred: "Deferred",
  rejected: "Rejected",
  cancelled: "Cancelled",
  planRequested: "Plan Requested",
  planCreated: "Plan Created",
  planApproved: "Plan Approved",
  planRejected: "Plan Rejected",
  planFailed: "Plan Failed",
  planEscalated: "Plan Escalated",
  implementing: "Implementing",
  implementationCompleted: "Impl. Completed",
  implementationFailed: "Impl. Failed",
  implementationBlocked: "Impl. Blocked",
  done: "Done",
};

export function IssueStatusBadge({ status, className }: IssueStatusBadgeProps) {
  return (
    <StatusBadge
      status={STATUS_LABELS[status]}
      colorClass={ISSUE_STATUS_COLORS[status]}
      className={className}
    />
  );
}
