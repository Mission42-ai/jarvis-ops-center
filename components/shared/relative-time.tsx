"use client";

import { formatRelativeTime } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface RelativeTimeProps {
  date: string;
  className?: string;
}

export function RelativeTime({ date, className }: RelativeTimeProps) {
  const absolute = new Date(date).toLocaleString();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <time dateTime={date} className={`text-sm text-muted-foreground ${className ?? ""}`}>
          {formatRelativeTime(date)}
        </time>
      </TooltipTrigger>
      <TooltipContent>{absolute}</TooltipContent>
    </Tooltip>
  );
}
