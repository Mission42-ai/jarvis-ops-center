"use client";

import { useQuery } from "@tanstack/react-query";
import type { Issue, ProjectionResponse } from "@/lib/types";
import { POLLING_INTERVAL } from "@/lib/constants";

async function fetchIssues(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}): Promise<ProjectionResponse<Issue>> {
  const searchParams = new URLSearchParams();
  if (params?.limit) searchParams.set("limit", String(params.limit));
  if (params?.offset) searchParams.set("offset", String(params.offset));
  if (params?.filter) searchParams.set("filter", JSON.stringify(params.filter));

  const res = await fetch(`/api/projections/IssueBoard?${searchParams}`);
  if (!res.ok) throw new Error("Failed to fetch issues");
  return res.json();
}

async function fetchIssue(id: string): Promise<Issue> {
  const res = await fetch(`/api/projections/IssueBoard/${id}`);
  if (!res.ok) throw new Error("Failed to fetch issue");
  return res.json();
}

export function useIssues(params?: {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
}) {
  return useQuery({
    queryKey: ["issues", params],
    queryFn: () => fetchIssues(params),
    refetchInterval: POLLING_INTERVAL,
  });
}

export function useIssue(id: string) {
  return useQuery({
    queryKey: ["issue", id],
    queryFn: () => fetchIssue(id),
    refetchInterval: POLLING_INTERVAL,
    enabled: !!id,
  });
}
