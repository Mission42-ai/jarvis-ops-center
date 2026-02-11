"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PipelineStage } from "@/lib/constants";
import type { Issue } from "@/lib/types";
import { IssueCard } from "./issue-card";

interface IssuePipelineColumnProps {
  stage: PipelineStage;
  issues: Issue[];
}

export function IssuePipelineColumn({ stage, issues }: IssuePipelineColumnProps) {
  return (
    <div className="flex flex-col w-72 shrink-0">
      <div className={cn("flex items-center gap-2 rounded-t-lg border-b-2 px-3 py-2", stage.color)}>
        <span className="text-sm font-semibold">{stage.label}</span>
        <Badge variant="secondary" className="text-xs h-5 min-w-5 justify-center">
          {issues.length}
        </Badge>
      </div>
      <ScrollArea className="flex-1 min-h-0">
        <div className="space-y-2 p-2">
          {issues.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-6">
              No issues
            </p>
          ) : (
            issues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
