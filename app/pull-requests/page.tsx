"use client";

import { usePullRequests } from "@/hooks/use-pull-requests";
import { PrBoard } from "@/components/pull-requests/pr-board";
import { PageHeader } from "@/components/shared/page-header";
import { TableSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

export default function PullRequestsPage() {
  const { data, isLoading, error } = usePullRequests();

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Pull Requests"
        description="Track pull requests across repositories"
      />

      {isLoading && <TableSkeleton />}
      {error && <ErrorState message={error.message} />}
      {data && <PrBoard pullRequests={data.documents} />}
    </div>
  );
}
