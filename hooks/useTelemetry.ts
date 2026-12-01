"use client";

import { useState, useEffect } from "react";
import type { TelemetryMetricsDTO } from "@/types/api.types";
import { getApiBaseUrl } from "@/ui/lib/api";

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState<TelemetryMetricsDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchTelemetry() {
      try {
        const res = await fetch(`${getApiBaseUrl()}/telemetry`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const response = (await res.json()) as {
          success?: boolean;
          data?: TelemetryMetricsDTO;
        };
        if (mounted && response?.success && response?.data) {
          setTelemetry(response.data);
        }
      } catch {
        // Fallback default
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchTelemetry();

    // Poll every 30 seconds for live network updates
    const interval = setInterval(fetchTelemetry, 30000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return { telemetry, loading };
}
