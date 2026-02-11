"use client";

import Link from "next/link";
import { GitPullRequestIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RelativeTime } from "@/components/shared/relative-time";
import { PRIORITY_COLORS, CATEGORY_COLORS } from "@/lib/constants";
import type { Issue } from "@/lib/types";
import { cn } from "@/lib/utils";

interface IssueCardProps {
  issue: Issue;
}

export function IssueCard({ issue }: IssueCardProps) {
  return (
    <Link href={`/issues/${issue.id}`} className="block">
      <div className="rounded-lg border bg-card p-3 shadow-sm hover:shadow-md transition-shadow space-y-2">
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-mono text-muted-foreground">
            #{issue.issueNumber}
          </span>
          <div className="flex items-center gap-1">
            {issue.prRef && (
              <GitPullRequestIcon className="h-3.5 w-3.5 text-purple-500" />
            )}
          </div>
        </div>

        <p className="text-sm font-medium leading-snug line-clamp-2">
          {issue.title}
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className={cn("text-[10px] px-1.5 py-0", PRIORITY_COLORS[issue.priority])}
          >
            {issue.priority}
          </Badge>
          <Badge
            variant="outline"
            className={cn("text-[10px] px-1.5 py-0", CATEGORY_COLORS[issue.category])}
          >
            {issue.category}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="truncate max-w-[100px]">{issue.author}</span>
          <RelativeTime date={issue.createdAt} className="text-xs" />
        </div>
      </div>
    </Link>
  );
}
