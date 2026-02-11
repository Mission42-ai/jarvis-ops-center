"use client";

import type { PullRequest } from "@/lib/types";
import { useIssues } from "@/hooks/use-issues";
import { useExecutions } from "@/hooks/use-executions";
import { PrStatusBadge } from "./pr-status-badge";
import { ExternalLink } from "@/components/shared/external-link";
import { RelativeTime } from "@/components/shared/relative-time";
import { AggregateLink } from "@/components/shared/aggregate-link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCost, formatDuration, formatTokens } from "@/lib/utils";

interface PrDetailProps {
  pr: PullRequest;
}

export function PrDetail({ pr }: PrDetailProps) {
  // Find issues linked to this PR via Issue.prRef
  const { data: issuesData } = useIssues({ limit: 100 });
  const linkedIssues = (issuesData?.documents ?? []).filter(
    (issue) => issue.prRef === pr.id
  );

  // Also parse issueRefs (comma-separated) for display
  const issueRefIds = pr.issueRefs
    ? pr.issueRefs.split(",").map((ref) => ref.trim()).filter(Boolean)
    : [];

  // Find executions with sourceRef = this PR's id
  const { data: executionsData } = useExecutions({
    filter: { sourceRef: pr.id },
  });
  const executions = executionsData?.documents ?? [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">
              #{pr.prNumber}
            </h1>
            <PrStatusBadge status={pr.status} />
          </div>
          <p className="text-lg text-foreground">{pr.title}</p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span>
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{pr.branch}</code>
              {" "}
              into{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{pr.baseBranch}</code>
            </span>
            <span className="text-muted-foreground/50">|</span>
            <span>{pr.repo}</span>
          </div>
        </div>
        <ExternalLink href={pr.url}>View on GitHub</ExternalLink>
      </div>

      <Separator />

      {/* Details grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Merge info */}
        {(pr.mergedBy || pr.mergeCommit) && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Merge Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {pr.mergedBy && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Merged by</span>
                  <span>{pr.mergedBy}</span>
                </div>
              )}
              {pr.mergeCommit && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Merge commit</span>
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    {pr.mergeCommit.slice(0, 7)}
                  </code>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Timing */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Timeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created</span>
              <RelativeTime date={pr.createdAt} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Review Comments */}
      {pr.lastReviewComments && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Review Comments</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-md bg-muted p-4 text-sm">
              {pr.lastReviewComments}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Linked Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">
            Linked Issues ({linkedIssues.length + issueRefIds.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {linkedIssues.length === 0 && issueRefIds.length === 0 ? (
            <p className="text-sm text-muted-foreground">No linked issues found.</p>
          ) : (
            <div className="space-y-2">
              {linkedIssues.map((issue) => (
                <div key={issue.id} className="flex items-center gap-3 text-sm">
                  <AggregateLink
                    type="issue"
                    id={issue.id}
                    label={`#${issue.issueNumber}`}
                  />
                  <span className="truncate">{issue.title}</span>
                </div>
              ))}
              {issueRefIds
                .filter((refId) => !linkedIssues.some((i) => i.id === refId))
                .map((refId) => (
                  <div key={refId} className="flex items-center gap-3 text-sm">
                    <AggregateLink
                      type="issue"
                      id={refId}
                      label={refId.slice(0, 8)}
                    />
                  </div>
                ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Executions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">
            Executions ({executions.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {executions.length === 0 ? (
            <p className="text-sm text-muted-foreground">No executions found for this PR.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Tokens</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {executions.map((exec) => (
                  <TableRow key={exec.id}>
                    <TableCell>
                      <AggregateLink
                        type="execution"
                        id={exec.id}
                        label={exec.purpose}
                      />
                    </TableCell>
                    <TableCell className="text-sm capitalize">{exec.status}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDuration(exec.duration)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatCost(exec.cost)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatTokens(exec.tokensUsed)}
                    </TableCell>
                    <TableCell>
                      <RelativeTime date={exec.createdAt} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
