"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import type { Issue, PullRequest, Execution } from "@/lib/types";

interface SystemHealthProps {
  issues: Issue[] | undefined;
  pullRequests: PullRequest[] | undefined;
  executions: Execution[] | undefined;
  isLoading: boolean;
}

const DONE_STATUSES = new Set(["done"]);
const STALLED_STATUSES = new Set([
  "deferred",
  "rejected",
  "cancelled",
  "planRejected",
  "planFailed",
  "planEscalated",
  "implementationFailed",
  "implementationBlocked",
]);

export function SystemHealth({
  issues,
  pullRequests,
  executions,
  isLoading,
}: SystemHealthProps) {
  if (isLoading) return <CardSkeleton />;

  const activeIssues = (issues ?? []).filter(
    (i) => !DONE_STATUSES.has(i.status) && !STALLED_STATUSES.has(i.status)
  ).length;

  const openPRs = (pullRequests ?? []).filter(
    (pr) => pr.status !== "merged"
  ).length;

  const failedExecs = (executions ?? []).filter(
    (e) => e.status === "failed" || e.completionStatus === "failed"
  ).length;

  const stats = [
    {
      label: "Active Issues",
      value: activeIssues,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Open PRs",
      value: openPRs,
      color: "text-violet-600",
      bgColor: "bg-violet-50",
    },
    {
      label: "Failed Execs",
      value: failedExecs,
      color: failedExecs > 0 ? "text-red-600" : "text-green-600",
      bgColor: failedExecs > 0 ? "bg-red-50" : "bg-green-50",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Health</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center rounded-lg ${stat.bgColor} p-3`}
            >
              <span className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
