"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { formatCost, formatTokens } from "@/lib/utils";
import type { Execution } from "@/lib/types";

interface CostSummaryProps {
  executions: Execution[] | undefined;
  isLoading: boolean;
}

export function CostSummary({ executions, isLoading }: CostSummaryProps) {
  if (isLoading) return <CardSkeleton />;

  const items = executions ?? [];
  const totalCost = items.reduce((sum, e) => sum + (Number(e.cost) || 0), 0);
  const totalTokens = items.reduce((sum, e) => sum + (Number(e.tokensUsed) || 0), 0);
  const count = items.length;
  const avgCost = count > 0 ? totalCost / count : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Cost Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-3xl font-bold tracking-tight">
          {formatCost(totalCost)}
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Tokens</p>
            <p className="text-sm font-medium">{formatTokens(totalTokens)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Executions</p>
            <p className="text-sm font-medium">{count}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Avg Cost</p>
            <p className="text-sm font-medium">{formatCost(avgCost)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
