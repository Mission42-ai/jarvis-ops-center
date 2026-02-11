"use client";

import type { PullRequest } from "@/lib/types";
import { PrCard } from "./pr-card";
import { EmptyState } from "@/components/shared/empty-state";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PrBoardProps {
  pullRequests: PullRequest[];
}

export function PrBoard({ pullRequests }: PrBoardProps) {
  if (pullRequests.length === 0) {
    return <EmptyState title="No pull requests" description="There are no pull requests to display." />;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>PR#</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Branch</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Issues</TableHead>
          <TableHead>Created</TableHead>
          <TableHead>Link</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pullRequests.map((pr) => (
          <PrCard key={pr.id} pr={pr} />
        ))}
      </TableBody>
    </Table>
  );
}
