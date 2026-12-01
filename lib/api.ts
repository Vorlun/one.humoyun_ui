const DEFAULT_BACKEND_URL = "http://170.168.6.161:4000";

export function getBackendTargetUrl(): string {
  const raw =
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_BACKEND_URL;
  return raw.replace(/\/$/, "");
}

export function getApiBaseUrl(): string {
  if (typeof window === "undefined") {
    return getBackendTargetUrl();
  }

  const configured = (process.env.NEXT_PUBLIC_API_URL || "").trim().replace(/\/$/, "");
  if (configured.startsWith("https://")) {
    return configured;
  }

  // On HTTPS origins (e.g. Vercel), route through same-origin Next.js API proxy
  // to avoid Mixed Content blocking against HTTP backend servers.
  if (window.location.protocol === "https:") {
    return "/api/v1";
  }

  return configured || "http://localhost:4000";
}
