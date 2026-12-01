export interface ApiPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  fieldErrors?: Record<string, string[]>;
  timestamp: string;
  meta?: ApiPaginationMeta | Record<string, unknown>;
}

export interface ContactMessageDTO {
  subject: string;
  message: string;
  senderEmail?: string;
  senderContact?: string; // Phone or Telegram
  honeyPot?: string; // Bot / Spam trap field
}

export interface LatencyMetric {
  region: string;
  pingMs: number;
  status: "OPTIMAL" | "NOMINAL" | "DEGRADED";
}

export interface TelemetryMetricsDTO {
  fps: number;
  uptime: string;
  uptimeSeconds: number;
  nodesOnline: number;
  latencies: LatencyMetric[];
  activeConnections: number;
  systemStatus: "OPTIMAL" | "DEGRADED" | "CRITICAL";
  memoryUsageMb: number;
  cacheHitRatio: string;
  workerQueue: {
    active: number;
    completed: number;
    failed: number;
  };
}
