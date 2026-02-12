"use client";

import { PageHeader } from "@/components/shared/page-header";
import { ExecutionTable } from "@/components/executions/execution-table";

export default function ExecutionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Execution Log"
        description="AI agent execution history with cost and token tracking"
      />
      <ExecutionTable />
    </div>
  );
}
