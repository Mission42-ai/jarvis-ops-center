import { NextResponse } from "next/server";
import { fetchProjectionById } from "@/lib/api/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ projection: string; id: string }> },
) {
  const { projection, id } = await params;

  try {
    const data = await fetchProjectionById(projection, id);
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
