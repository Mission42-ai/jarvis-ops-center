"use client";

import type { Deployment } from "@/lib/types";
import { DeploymentStatusBadge } from "./deployment-status-badge";
import { RelativeTime } from "@/components/shared/relative-time";
import { ExternalLink } from "@/components/shared/external-link";
import { AggregateLink } from "@/components/shared/aggregate-link";
import { TableRow, TableCell } from "@/components/ui/table";
import { formatDuration } from "@/lib/utils";

interface DeploymentRowProps {
  deployment: Deployment;
}

export function DeploymentRow({ deployment }: DeploymentRowProps) {
  return (
    <TableRow>
      <TableCell className="capitalize">{deployment.environment}</TableCell>
      <TableCell>
        {deployment.prRef ? (
          <AggregateLink type="pull-request" id={deployment.prRef} label={deployment.prRef.slice(0, 8)} />
        ) : (
          <span className="text-sm text-muted-foreground">--</span>
        )}
      </TableCell>
      <TableCell>
        <DeploymentStatusBadge status={deployment.status} />
      </TableCell>
      <TableCell>
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
          {deployment.commitSha.slice(0, 7)}
        </code>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {deployment.duration ? formatDuration(deployment.duration) : "--"}
      </TableCell>
      <TableCell>
        <RelativeTime date={deployment.createdAt} />
      </TableCell>
      <TableCell>
        {deployment.deploymentUrl ? (
          <ExternalLink href={deployment.deploymentUrl}>View</ExternalLink>
        ) : (
          <span className="text-sm text-muted-foreground">--</span>
        )}
      </TableCell>
    </TableRow>
  );
}
