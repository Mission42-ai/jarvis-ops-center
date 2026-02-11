"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { PIPELINE_STAGES } from "@/lib/constants";
import type { Issue } from "@/lib/types";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface PipelineSummaryProps {
  issues: Issue[] | undefined;
  isLoading: boolean;
}

export function PipelineSummary({ issues, isLoading }: PipelineSummaryProps) {
  if (isLoading) return <CardSkeleton />;

  const stageCounts = PIPELINE_STAGES.map((stage) => {
    const count = (issues ?? []).filter((issue) =>
      stage.statuses.includes(issue.status)
    ).length;
    return { ...stage, count };
  });

  const total = stageCounts.reduce((sum, s) => sum + s.count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {total === 0 ? (
          <p className="text-sm text-muted-foreground">No issues tracked</p>
        ) : (
          <>
            <div className="flex h-6 w-full overflow-hidden rounded-full">
              {stageCounts.map((stage) =>
                stage.count > 0 ? (
                  <Tooltip key={stage.key}>
                    <TooltipTrigger asChild>
                      <Link
                        href={`/issues?stage=${stage.key}`}
                        className={`${stage.color} flex items-center justify-center text-xs font-medium transition-opacity hover:opacity-80`}
                        style={{
                          width: `${(stage.count / total) * 100}%`,
                        }}
                      >
                        {stage.count}
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      {stage.label}: {stage.count} issue{stage.count !== 1 ? "s" : ""}
                    </TooltipContent>
                  </Tooltip>
                ) : null
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {stageCounts.map((stage) => (
                <div key={stage.key} className="flex items-center gap-1.5 text-xs">
                  <span
                    className={`inline-block h-2.5 w-2.5 rounded-sm ${stage.color}`}
                  />
                  <span className="text-muted-foreground">
                    {stage.label}: {stage.count}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
