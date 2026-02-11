"use client";

import { CircleDot, GitPullRequest, Play, Rocket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { RelativeTime } from "@/components/shared/relative-time";
import { AggregateLink } from "@/components/shared/aggregate-link";
import type { Issue, PullRequest, Execution, Deployment } from "@/lib/types";

interface RecentActivityProps {
  issues: Issue[] | undefined;
  pullRequests: PullRequest[] | undefined;
  executions: Execution[] | undefined;
  deployments: Deployment[] | undefined;
  isLoading: boolean;
}

interface ActivityItem {
  id: string;
  type: "issue" | "pull-request" | "execution" | "deployment";
  title: string;
  createdAt: string;
}

const TYPE_ICONS = {
  issue: CircleDot,
  "pull-request": GitPullRequest,
  execution: Play,
  deployment: Rocket,
} as const;

const TYPE_COLORS = {
  issue: "text-blue-500",
  "pull-request": "text-violet-500",
  execution: "text-amber-500",
  deployment: "text-green-500",
} as const;

export function RecentActivity({
  issues,
  pullRequests,
  executions,
  deployments,
  isLoading,
}: RecentActivityProps) {
  if (isLoading) return <CardSkeleton />;

  const items: ActivityItem[] = [
    ...(issues ?? []).map((i) => ({
      id: i.id,
      type: "issue" as const,
      title: i.title,
      createdAt: i.createdAt,
    })),
    ...(pullRequests ?? []).map((pr) => ({
      id: pr.id,
      type: "pull-request" as const,
      title: pr.title,
      createdAt: pr.createdAt,
    })),
    ...(executions ?? []).map((e) => ({
      id: e.id,
      type: "execution" as const,
      title: (e.summary || `${e.purpose} execution`).split("\n")[0].slice(0, 120),
      createdAt: e.createdAt,
    })),
    ...(deployments ?? []).map((d) => ({
      id: d.id,
      type: "deployment" as const,
      title: `Deploy ${d.environment} (${d.commitSha.slice(0, 7)})`,
      createdAt: d.createdAt,
    })),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recent activity</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => {
              const Icon = TYPE_ICONS[item.type];
              return (
                <div key={`${item.type}-${item.id}`} className="flex items-start gap-3">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${TYPE_COLORS[item.type]}`} />
                  <div className="min-w-0 flex-1">
                    <AggregateLink
                      type={item.type}
                      id={item.id}
                      label={item.title}
                      className="line-clamp-1 block"
                    />
                    <RelativeTime date={item.createdAt} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
