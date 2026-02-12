"use client";

import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { useIssues } from "@/hooks/use-issues";
import { usePullRequests } from "@/hooks/use-pull-requests";
import { useExecutions } from "@/hooks/use-executions";
import { useDeployments } from "@/hooks/use-deployments";
import { PipelineSummary } from "@/components/dashboard/pipeline-summary";
import { CostSummary } from "@/components/dashboard/cost-summary";
import { SystemHealth } from "@/components/dashboard/system-health";
import { RecentActivity } from "@/components/dashboard/recent-activity";

const FETCH_PARAMS = { limit: 100 };

export default function DashboardPage() {
  const issues = useIssues(FETCH_PARAMS);
  const pullRequests = usePullRequests(FETCH_PARAMS);
  const executions = useExecutions(FETCH_PARAMS);
  const deployments = useDeployments(FETCH_PARAMS);

  const hasError =
    issues.isError || pullRequests.isError || executions.isError || deployments.isError;

  const isLoading =
    issues.isLoading || pullRequests.isLoading || executions.isLoading || deployments.isLoading;

  if (hasError) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Overview of the Jarvis AI-CTO pipeline"
        />
        <ErrorState message="Failed to load dashboard data." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of the Jarvis AI-CTO pipeline"
      />
      <div className="grid gap-6 md:grid-cols-2">
        <PipelineSummary
          issues={issues.data?.documents}
          isLoading={isLoading}
        />
        <CostSummary
          executions={executions.data?.documents}
          isLoading={isLoading}
        />
        <SystemHealth
          issues={issues.data?.documents}
          pullRequests={pullRequests.data?.documents}
          executions={executions.data?.documents}
          isLoading={isLoading}
        />
        <RecentActivity
          issues={issues.data?.documents}
          pullRequests={pullRequests.data?.documents}
          executions={executions.data?.documents}
          deployments={deployments.data?.documents}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
