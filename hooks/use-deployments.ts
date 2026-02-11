"use client";

import { useQuery } from "@tanstack/react-query";
import type { Deployment, ProjectionResponse } from "@/lib/types";
import { POLLING_INTERVAL } from "@/lib/constants";

async function fetchDeployments(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}): Promise<ProjectionResponse<Deployment>> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  if (params?.filter) searchParams.set("filter", JSON.stringify(params.filter));

  const res = await fetch(`/api/projections/DeploymentLog?${searchParams}`);
  if (!res.ok) throw new Error("Failed to fetch deployments");
  return res.json();
}

export function useDeployments(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}) {
  return useQuery({
    queryKey: ["deployments", params],
    queryFn: () => fetchDeployments(params),
    refetchInterval: POLLING_INTERVAL,
  });
}
