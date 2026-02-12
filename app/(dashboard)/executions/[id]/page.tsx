"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { ExecutionDetail } from "@/components/executions/execution-detail";

export default function ExecutionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon-sm" asChild>
          <Link href="/executions">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <PageHeader title="Execution Detail" />
      </div>
      <ExecutionDetail id={id} />
    </div>
  );
}
