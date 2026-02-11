"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: string;
  colorClass: string;
  className?: string;
}

export function StatusBadge({ status, colorClass, className }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium text-xs", colorClass, className)}>
      {status}
    </Badge>
  );
}
