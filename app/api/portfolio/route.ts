import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/ui/lib/api";

export async function GET(request: Request) {
  try {
    const { search } = new URL(request.url);
    const res = await fetch(`${getApiBaseUrl()}/portfolio${search}`, {
      cache: "no-store",
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err: unknown) {
    const errorMessage =
      err instanceof Error ? err.message : "Failed to retrieve portfolio data";
    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        timestamp: new Date().toISOString(),
      },
      { status: 502 }
    );
  }
}
