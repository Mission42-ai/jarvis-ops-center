"use client";

import { Badge } from "@/components/ui/badge";
import { formatCost } from "@/lib/utils";

interface ExecutionCostBadgeProps {
  cost: number;
  className?: string;
}

export function ExecutionCostBadge({ cost, className }: ExecutionCostBadgeProps) {
  return (
    <Badge variant="outline" className={className}>
      {formatCost(cost)}
    </Badge>
  );
}
