"use client";

import { useIssues } from "@/hooks/use-issues";
import { PageHeader } from "@/components/shared/page-header";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { IssuePipelineBoard } from "@/components/issues/issue-pipeline-board";

export default function IssuesPage() {
  const { data, isLoading, error } = useIssues({ limit: 100 });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Issue Pipeline"
        description="Track issues through the AI-CTO pipeline stages"
      />

      {isLoading ? (
        <LoadingSkeleton />
      ) : error ? (
        <ErrorState message="Failed to load issues" />
      ) : !data || data.documents.length === 0 ? (
        <EmptyState title="No issues" description="No issues found in the pipeline." />
      ) : (
        <IssuePipelineBoard issues={data.documents} />
      )}
    </div>
  );
}
