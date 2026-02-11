"use client";

import { use } from "react";
import { usePullRequest } from "@/hooks/use-pull-requests";
import { PrDetail } from "@/components/pull-requests/pr-detail";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

export default function PullRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: pr, isLoading, error } = usePullRequest(id);

  return (
    <div className="space-y-6 p-6">
      {isLoading && <LoadingSkeleton />}
      {error && <ErrorState message={error.message} />}
      {pr && <PrDetail pr={pr} />}
    </div>
  );
}
