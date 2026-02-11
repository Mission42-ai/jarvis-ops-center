"use client";

import { StatusBadge } from "@/components/shared/status-badge";
import { DEPLOYMENT_STATUS_COLORS } from "@/lib/constants";
import type { DeploymentStatus } from "@/lib/types";

interface DeploymentStatusBadgeProps {
  status: DeploymentStatus;
  className?: string;
}

const STATUS_LABELS: Record<DeploymentStatus, string> = {
  triggered: "Triggered",
  completed: "Completed",
  failed: "Failed",
};

export function DeploymentStatusBadge({ status, className }: DeploymentStatusBadgeProps) {
  return (
    <StatusBadge
      status={STATUS_LABELS[status] ?? status}
      colorClass={DEPLOYMENT_STATUS_COLORS[status] ?? ""}
      className={className}
    />
  );
}
