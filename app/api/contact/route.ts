import { NextResponse } from "next/server";
import { getBackendTargetUrl } from "@/ui/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${getBackendTargetUrl()}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to dispatch inquiry to backend API",
        timestamp: new Date().toISOString(),
      },
      { status: 502 }
    );
  }
}
