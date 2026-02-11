"use client";

import { useMemo, useState } from "react";
import {
  Table,
  TableBody,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useExecutions } from "@/hooks/use-executions";
import { ExecutionFilters } from "./execution-filters";
import { ExecutionRow } from "./execution-row";
import { TableSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { formatCost, formatTokens } from "@/lib/utils";
import type { Execution } from "@/lib/types";

const PAGE_SIZE = 20;

export function ExecutionTable() {
  const [purpose, setPurpose] = useState("all");
  const [status, setStatus] = useState("all");
  const [sourceAggregate, setSourceAggregate] = useState("all");
  const [page, setPage] = useState(0);

  // Fetch all records (limit=100 covers 65+ executions)
  const { data, isLoading, error } = useExecutions({ limit: 100 });

  // Client-side filtering
  const filtered = useMemo(() => {
    if (!data?.documents) return [];
    return data.documents.filter((e: Execution) => {
      if (purpose !== "all" && e.purpose !== purpose) return false;
      if (status !== "all" && e.status !== status) return false;
      if (sourceAggregate !== "all" && e.sourceAggregate !== sourceAggregate) return false;
      return true;
    });
  }, [data?.documents, purpose, status, sourceAggregate]);

  // Cost/token totals for filtered set
  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, e) => ({
        cost: acc.cost + e.cost,
        tokens: acc.tokens + e.tokensUsed,
      }),
      { cost: 0, tokens: 0 },
    );
  }, [filtered]);

  // Pagination
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  // Reset page when filters change
  const handleFilterChange = (setter: (v: string) => void) => (value: string) => {
    setter(value);
    setPage(0);
  };

  if (isLoading) return <TableSkeleton rows={10} />;
  if (error) return <ErrorState message="Failed to load executions." />;

  return (
    <div className="space-y-4">
      <ExecutionFilters
        purpose={purpose}
        status={status}
        sourceAggregate={sourceAggregate}
        onPurposeChange={handleFilterChange(setPurpose)}
        onStatusChange={handleFilterChange(setStatus)}
        onSourceAggregateChange={handleFilterChange(setSourceAggregate)}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No executions found"
          description="No executions match the current filters."
        />
      ) : (
        <>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Purpose</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Completion</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead className="text-right">Tokens</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((execution) => (
                <ExecutionRow key={execution.id} execution={execution} />
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={5} className="font-medium">
                  Totals ({filtered.length} execution{filtered.length !== 1 ? "s" : ""})
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {formatCost(totals.cost)}
                </TableCell>
                <TableCell className="text-right font-mono font-medium">
                  {formatTokens(totals.tokens)}
                </TableCell>
                <TableCell colSpan={2} />
              </TableRow>
            </TableFooter>
          </Table>

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Page {page + 1} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
