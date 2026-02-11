"use client";

import Link from "next/link";
import type { PullRequest } from "@/lib/types";
import { PrStatusBadge } from "./pr-status-badge";
import { ExternalLink } from "@/components/shared/external-link";
import { RelativeTime } from "@/components/shared/relative-time";
import { TableRow, TableCell } from "@/components/ui/table";

interface PrCardProps {
  pr: PullRequest;
}

export function PrCard({ pr }: PrCardProps) {
  return (
    <TableRow>
      <TableCell className="font-medium">
        <Link
          href={`/pull-requests/${pr.id}`}
          className="text-blue-600 hover:text-blue-800 hover:underline"
        >
          #{pr.prNumber}
        </Link>
      </TableCell>
      <TableCell className="max-w-xs truncate">
        <Link
          href={`/pull-requests/${pr.id}`}
          className="hover:underline"
        >
          {pr.title}
        </Link>
      </TableCell>
      <TableCell>
        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
          {pr.branch}
        </code>
      </TableCell>
      <TableCell>
        <PrStatusBadge status={pr.status} />
      </TableCell>
      <TableCell>
        {pr.issueRefs ? (
          <span className="text-sm text-muted-foreground">{pr.issueRefs}</span>
        ) : (
          <span className="text-sm text-muted-foreground">--</span>
        )}
      </TableCell>
      <TableCell>
        <RelativeTime date={pr.createdAt} />
      </TableCell>
      <TableCell>
        <ExternalLink href={pr.url}>GitHub</ExternalLink>
      </TableCell>
    </TableRow>
  );
}
