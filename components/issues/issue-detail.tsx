"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ExternalLink } from "@/components/shared/external-link";
import { RelativeTime } from "@/components/shared/relative-time";
import { AggregateLink } from "@/components/shared/aggregate-link";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { IssueStatusBadge } from "./issue-status-badge";
import { PRIORITY_COLORS, CATEGORY_COLORS, EXECUTION_STATUS_COLORS, EXECUTION_PURPOSE_COLORS } from "@/lib/constants";
import { cn, parseSteps, formatDuration, formatCost } from "@/lib/utils";
import { useExecutions } from "@/hooks/use-executions";
import type { Issue } from "@/lib/types";
import { CheckCircle2Icon, CircleIcon, GitBranchIcon, GitPullRequestIcon } from "lucide-react";

interface IssueDetailProps {
  issue: Issue;
}

export function IssueDetail({ issue }: IssueDetailProps) {
  const { data: executionsData, isLoading: executionsLoading } = useExecutions({
    limit: 50,
    filter: { sourceRef: issue.id },
  });

  const executions = executionsData?.documents ?? [];
  const steps = parseSteps(issue.steps);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-mono text-muted-foreground">
                #{issue.issueNumber}
              </span>
              <IssueStatusBadge status={issue.status} />
              <Badge
                variant="outline"
                className={cn("text-xs", PRIORITY_COLORS[issue.priority])}
              >
                {issue.priority}
              </Badge>
              <Badge
                variant="outline"
                className={cn("text-xs", CATEGORY_COLORS[issue.category])}
              >
                {issue.category}
              </Badge>
            </div>
            <h1 className="text-xl font-bold tracking-tight">{issue.title}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>by {issue.author}</span>
              <span>in {issue.repo}</span>
              <RelativeTime date={issue.createdAt} />
            </div>
          </div>
          <ExternalLink href={issue.url}>GitHub</ExternalLink>
        </div>
      </div>

      <Separator />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main content: 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Body */}
          {issue.body && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {issue.body}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Approach */}
          {issue.approach && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Approach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {issue.approach}
                </p>
              </CardContent>
            </Card>
          )}

          {/* Steps */}
          {steps.length > 0 && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  Steps
                  {issue.estimatedSteps != null && (
                    <span className="text-muted-foreground font-normal ml-2">
                      {issue.currentStepIndex ?? 0} / {issue.estimatedSteps}
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2">
                  {steps.map((step, i) => {
                    const completed =
                      issue.currentStepIndex != null && i < issue.currentStepIndex;
                    return (
                      <li key={i} className="flex items-start gap-2">
                        {completed ? (
                          <CheckCircle2Icon className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        ) : (
                          <CircleIcon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                        )}
                        <div>
                          <p className={cn("text-sm", completed && "line-through text-muted-foreground")}>
                            {step.title}
                          </p>
                          {step.description && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {step.description}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </CardContent>
            </Card>
          )}

          {/* Last reason */}
          {issue.lastReason && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Last Reason</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {issue.lastReason}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar: cross-references */}
        <div className="space-y-6">
          {/* Branch */}
          {issue.branch && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <GitBranchIcon className="h-4 w-4" />
                  Branch
                </CardTitle>
              </CardHeader>
              <CardContent>
                <code className="text-xs bg-muted px-2 py-1 rounded">{issue.branch}</code>
              </CardContent>
            </Card>
          )}

          {/* Linked PR */}
          {issue.prRef && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <GitPullRequestIcon className="h-4 w-4" />
                  Linked Pull Request
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AggregateLink
                  type="pull-request"
                  id={issue.prRef}
                  label={`PR ${issue.prRef.slice(0, 8)}...`}
                />
              </CardContent>
            </Card>
          )}

          {/* Last Execution */}
          {issue.lastExecutionId && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Last Execution</CardTitle>
              </CardHeader>
              <CardContent>
                <AggregateLink
                  type="execution"
                  id={issue.lastExecutionId}
                  label={`Execution ${issue.lastExecutionId.slice(0, 8)}...`}
                />
              </CardContent>
            </Card>
          )}

          {/* Execution History */}
          <Card className="py-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Execution History</CardTitle>
            </CardHeader>
            <CardContent>
              {executionsLoading ? (
                <LoadingSkeleton />
              ) : executions.length === 0 ? (
                <p className="text-xs text-muted-foreground">No executions found</p>
              ) : (
                <div className="space-y-2">
                  {executions.map((exec) => (
                    <div
                      key={exec.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <StatusBadge
                          status={exec.purpose}
                          colorClass={EXECUTION_PURPOSE_COLORS[exec.purpose]}
                          className="text-[10px]"
                        />
                        <StatusBadge
                          status={exec.status}
                          colorClass={EXECUTION_STATUS_COLORS[exec.status]}
                          className="text-[10px]"
                        />
                      </div>
                      <div className="flex items-center gap-2 shrink-0 text-muted-foreground">
                        <span>{formatDuration(exec.duration)}</span>
                        <span>{formatCost(exec.cost)}</span>
                        <AggregateLink
                          type="execution"
                          id={exec.id}
                          label="View"
                          className="text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary */}
          {issue.summary && (
            <Card className="py-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {issue.summary}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
