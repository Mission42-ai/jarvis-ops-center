"use client";

import { use } from "react";
import { useIssue } from "@/hooks/use-issues";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { IssueDetail } from "@/components/issues/issue-detail";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

export default function IssueDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: issue, isLoading, error } = useIssue(id);

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/issues" className="gap-1.5">
            <ArrowLeftIcon className="h-4 w-4" />
            Back to Pipeline
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : error ? (
        <ErrorState message="Failed to load issue" />
      ) : !issue ? (
        <ErrorState message="Issue not found" />
      ) : (
        <IssueDetail issue={issue} />
      )}
    </div>
  );
}
