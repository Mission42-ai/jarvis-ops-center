"use client";

import { useQuery } from "@tanstack/react-query";
import type { Execution, ProjectionResponse } from "@/lib/types";
import { POLLING_INTERVAL } from "@/lib/constants";

async function fetchExecutions(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}): Promise<ProjectionResponse<Execution>> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  if (params?.filter) searchParams.set("filter", JSON.stringify(params.filter));

  const res = await fetch(`/api/projections/ExecutionLog?${searchParams}`);
  if (!res.ok) throw new Error("Failed to fetch executions");
  return res.json();
}

async function fetchExecution(id: string): Promise<Execution> {
  const res = await fetch(`/api/projections/ExecutionLog/${id}`);
  if (!res.ok) throw new Error("Failed to fetch execution");
  return res.json();
}

export function useExecutions(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}) {
  return useQuery({
    queryKey: ["executions", params],
    queryFn: () => fetchExecutions(params),
    refetchInterval: POLLING_INTERVAL,
  });
}

export function useExecution(id: string) {
  return useQuery({
    queryKey: ["execution", id],
    queryFn: () => fetchExecution(id),
    refetchInterval: POLLING_INTERVAL,
    enabled: !!id,
  });
}
