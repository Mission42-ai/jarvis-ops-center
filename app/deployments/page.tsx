"use client";

import { useDeployments } from "@/hooks/use-deployments";
import { DeploymentTable } from "@/components/deployments/deployment-table";
import { PageHeader } from "@/components/shared/page-header";
import { TableSkeleton } from "@/components/shared/loading-skeleton";
import { ErrorState } from "@/components/shared/error-state";

export default function DeploymentsPage() {
  const { data, isLoading, error } = useDeployments();

  return (
    <div className="space-y-6 p-6">
      <PageHeader
        title="Deployments"
        description="Track deployment activity across environments"
      />

      {isLoading && <TableSkeleton />}
      {error && <ErrorState message={error.message} />}
      {data && <DeploymentTable deployments={data.documents} />}
    </div>
  );
}
