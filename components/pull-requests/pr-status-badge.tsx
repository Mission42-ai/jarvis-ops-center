"use client";

import { StatusBadge } from "@/components/shared/status-badge";
import { PR_STATUS_COLORS } from "@/lib/constants";
import type { PRStatus } from "@/lib/types";

interface PrStatusBadgeProps {
  status: PRStatus;
  className?: string;
}

const STATUS_LABELS: Record<PRStatus, string> = {
  created: "Created",
  reviewRequested: "Review Requested",
  reviewApproved: "Review Approved",
  changesRequested: "Changes Requested",
  changesApplied: "Changes Applied",
  approved: "Approved",
  blocked: "Blocked",
  pipelineFailed: "Pipeline Failed",
  reviewFailed: "Review Failed",
  merged: "Merged",
};

export function PrStatusBadge({ status, className }: PrStatusBadgeProps) {
  return (
    <StatusBadge
      status={STATUS_LABELS[status] ?? status}
      colorClass={PR_STATUS_COLORS[status] ?? ""}
      className={className}
    />
  );
}
