import { apiConfig, getProjectionUrl } from "./config";
import type { ProjectionResponse } from "@/lib/types";

export interface FetchProjectionParams {
  limit?: number;
  offset?: number;
  filter?: Record<string, string>;
  sort?: "asc" | "desc";
}

export async function fetchProjection<T>(
  projection: string,
  params: FetchProjectionParams = {},
): Promise<ProjectionResponse<T>> {
  const url = new URL(getProjectionUrl(projection));

  if (params.limit) url.searchParams.set("limit", String(params.limit));
  if (params.offset) url.searchParams.set("offset", String(params.offset));
  if (params.sort) url.searchParams.set("sort", params.sort);
  if (params.filter) {
    url.searchParams.set("filter", JSON.stringify(params.filter));
  }

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${apiConfig.authToken}` },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function fetchProjectionById<T>(
  projection: string,
  id: string,
): Promise<T> {
  const url = `${getProjectionUrl(projection)}/${id}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${apiConfig.authToken}` },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
