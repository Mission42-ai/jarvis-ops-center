import { NextRequest, NextResponse } from "next/server";
import { fetchProjection } from "@/lib/api/client";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projection: string }> },
) {
  const { projection } = await params;
  const searchParams = request.nextUrl.searchParams;

  const limit = searchParams.get("limit")
    ? Number(searchParams.get("limit"))
    : undefined;
  const offset = searchParams.get("offset")
    ? Number(searchParams.get("offset"))
    : undefined;
  const sort = searchParams.get("sort") as "asc" | "desc" | undefined;
  const filterParam = searchParams.get("filter");

  let filter: Record<string, string> | undefined;
  if (filterParam) {
    try {
      filter = JSON.parse(filterParam);
    } catch {
      return NextResponse.json({ error: "Invalid filter JSON" }, { status: 400 });
    }
  }

  try {
    const data = await fetchProjection(projection, { limit, offset, sort, filter });
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
