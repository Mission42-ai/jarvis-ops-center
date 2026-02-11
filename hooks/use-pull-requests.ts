"use client";

import { useQuery } from "@tanstack/react-query";
import type { PullRequest, ProjectionResponse } from "@/lib/types";
import { POLLING_INTERVAL } from "@/lib/constants";

async function fetchPullRequests(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}): Promise<ProjectionResponse<PullRequest>> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  if (params?.filter) searchParams.set("filter", JSON.stringify(params.filter));

  const res = await fetch(`/api/projections/PRBoard?${searchParams}`);
  if (!res.ok) throw new Error("Failed to fetch pull requests");
  return res.json();
}

async function fetchPullRequest(id: string): Promise<PullRequest> {
  const res = await fetch(`/api/projections/PRBoard/${id}`);
  if (!res.ok) throw new Error("Failed to fetch pull request");
  return res.json();
}

export function usePullRequests(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}) {
  return useQuery({
    queryKey: ["pull-requests", params],
    queryFn: () => fetchPullRequests(params),
    refetchInterval: POLLING_INTERVAL,
  });
}

export function usePullRequest(id: string) {
  return useQuery({
    queryKey: ["pull-request", id],
    queryFn: () => fetchPullRequest(id),
    refetchInterval: POLLING_INTERVAL,
    enabled: !!id,
  });
}
