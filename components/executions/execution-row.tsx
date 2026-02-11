"use client";

import Link from "next/link";
import { TableRow, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/status-badge";
import { AggregateLink } from "@/components/shared/aggregate-link";
import { RelativeTime } from "@/components/shared/relative-time";
import { formatCost, formatDuration, formatTokens } from "@/lib/utils";
import { EXECUTION_PURPOSE_COLORS, EXECUTION_STATUS_COLORS, COMPLETION_STATUS_COLORS } from "@/lib/constants";
import type { Execution, SourceAggregate } from "@/lib/types";

const SOURCE_AGGREGATE_MAP: Record<SourceAggregate, "issue" | "pull-request" | "deployment"> = {
  Issue: "issue",
  PullRequest: "pull-request",
  Deployment: "deployment",
};

interface ExecutionRowProps {
  execution: Execution;
}

export function ExecutionRow({ execution }: ExecutionRowProps) {
  const sourceType = SOURCE_AGGREGATE_MAP[execution.sourceAggregate];

  return (
    <TableRow>
      <TableCell>
        <Link
          href={`/executions/${execution.id}`}
          className="text-sm text-blue-600 hover:text-blue-800 hover:underline font-mono"
        >
          {execution.id.slice(0, 8)}
        </Link>
      </TableCell>
      <TableCell>
        <StatusBadge
          status={execution.purpose}
          colorClass={EXECUTION_PURPOSE_COLORS[execution.purpose]}
        />
      </TableCell>
      <TableCell>
        <AggregateLink
          type={sourceType}
          id={execution.sourceRef}
          label={`${execution.sourceAggregate}#${execution.sourceRef.slice(0, 8)}`}
        />
      </TableCell>
      <TableCell>
        <StatusBadge
          status={execution.status}
          colorClass={EXECUTION_STATUS_COLORS[execution.status]}
        />
      </TableCell>
      <TableCell>
        <StatusBadge
          status={execution.completionStatus}
          colorClass={COMPLETION_STATUS_COLORS[execution.completionStatus]}
        />
      </TableCell>
      <TableCell className="text-right font-mono text-sm">
        {formatCost(execution.cost)}
      </TableCell>
      <TableCell className="text-right font-mono text-sm">
        {formatTokens(execution.tokensUsed)}
      </TableCell>
      <TableCell className="text-right text-sm">
        {formatDuration(execution.duration)}
      </TableCell>
      <TableCell>
        <RelativeTime date={execution.createdAt} />
      </TableCell>
    </TableRow>
  );
}
