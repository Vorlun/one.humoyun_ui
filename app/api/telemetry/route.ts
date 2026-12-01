import { NextResponse } from "next/server";
import { getBackendTargetUrl } from "@/ui/lib/api";

export async function GET() {
  try {
    const res = await fetch(`${getBackendTargetUrl()}/telemetry`, {
      cache: "no-store",
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Telemetry service unavailable",
        timestamp: new Date().toISOString(),
      },
      { status: 502 }
    );
  }
}
