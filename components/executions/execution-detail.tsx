"use client";

import { useExecution } from "@/hooks/use-executions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/shared/status-badge";
import { AggregateLink } from "@/components/shared/aggregate-link";
import { RelativeTime } from "@/components/shared/relative-time";
import { LoadingSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { formatCost, formatDuration, formatTokens } from "@/lib/utils";
import {
  EXECUTION_PURPOSE_COLORS,
  EXECUTION_STATUS_COLORS,
  COMPLETION_STATUS_COLORS,
} from "@/lib/constants";
import type { SourceAggregate } from "@/lib/types";

const SOURCE_AGGREGATE_MAP: Record<SourceAggregate, "issue" | "pull-request" | "deployment"> = {
  Issue: "issue",
  PullRequest: "pull-request",
  Deployment: "deployment",
};

interface ExecutionDetailProps {
  id: string;
}

function DetailField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
      <div>{children}</div>
    </div>
  );
}

export function ExecutionDetail({ id }: ExecutionDetailProps) {
  const { data: execution, isLoading, error } = useExecution(id);

  if (isLoading) return <LoadingSkeleton />;
  if (error || !execution) return <ErrorState message="Failed to load execution." />;

  const sourceType = SOURCE_AGGREGATE_MAP[execution.sourceAggregate];

  let formattedOutput = "";
  if (execution.outputData) {
    try {
      formattedOutput = JSON.stringify(JSON.parse(execution.outputData), null, 2);
    } catch {
      formattedOutput = execution.outputData;
    }
  }

  return (
    <div className="space-y-6">
      {/* Metadata grid */}
      <Card>
        <CardHeader>
          <CardTitle>Execution Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <DetailField label="Purpose">
              <StatusBadge
                status={execution.purpose}
                colorClass={EXECUTION_PURPOSE_COLORS[execution.purpose]}
              />
            </DetailField>
            <DetailField label="Status">
              <StatusBadge
                status={execution.status}
                colorClass={EXECUTION_STATUS_COLORS[execution.status]}
              />
            </DetailField>
            <DetailField label="Completion">
              <StatusBadge
                status={execution.completionStatus}
                colorClass={COMPLETION_STATUS_COLORS[execution.completionStatus]}
              />
            </DetailField>
            <DetailField label="Source">
              <AggregateLink
                type={sourceType}
                id={execution.sourceRef}
                label={`${execution.sourceAggregate}#${execution.sourceRef.slice(0, 8)}`}
              />
            </DetailField>
            <DetailField label="Cost">
              <p className="text-sm font-mono">{formatCost(execution.cost)}</p>
            </DetailField>
            <DetailField label="Tokens">
              <p className="text-sm font-mono">{formatTokens(execution.tokensUsed)}</p>
            </DetailField>
            <DetailField label="Duration">
              <p className="text-sm">{formatDuration(execution.duration)}</p>
            </DetailField>
            <DetailField label="Created">
              <RelativeTime date={execution.createdAt} />
            </DetailField>
            <DetailField label="Model">
              <p className="text-sm font-mono">{execution.model}</p>
            </DetailField>
            <DetailField label="Repo">
              <p className="text-sm font-mono">{execution.repo}</p>
            </DetailField>
            <DetailField label="Branch">
              <p className="text-sm font-mono">{execution.branch || "—"}</p>
            </DetailField>
            <DetailField label="ID">
              <p className="text-sm font-mono text-muted-foreground">{execution.id}</p>
            </DetailField>
          </div>
        </CardContent>
      </Card>

      {/* Prompt */}
      {execution.prompt && (
        <Card>
          <CardHeader>
            <CardTitle>Prompt</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm whitespace-pre-wrap font-mono bg-muted/50 rounded-md p-4 max-h-96 overflow-y-auto">
              {execution.prompt}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Summary */}
      {execution.summary && (
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm whitespace-pre-wrap font-mono bg-muted/50 rounded-md p-4 max-h-96 overflow-y-auto">
              {execution.summary}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Output Data */}
      {formattedOutput && (
        <Card>
          <CardHeader>
            <CardTitle>Output Data</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm whitespace-pre-wrap font-mono bg-muted/50 rounded-md p-4 max-h-96 overflow-y-auto">
              {formattedOutput}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Error */}
      {execution.error && (
        <Card>
          <CardHeader>
            <CardTitle>Error</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="text-sm whitespace-pre-wrap font-mono bg-red-50 text-red-800 rounded-md p-4 max-h-96 overflow-y-auto">
              {execution.error}
            </pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
