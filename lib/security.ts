// Small server-side security helpers shared by the API routes.

/**
 * Best-effort in-memory rate limiter (per server instance).
 * On Vercel each warm instance keeps its own window, which is still enough to stop
 * simple form floods and password guessing from one address.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return false;
  }
  hits.push(now);
  buckets.set(key, hits);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
  return true;
}

export function clientIp(req: Request) {
  return (
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/** Treats "www.example.com" and "example.com" as the same site. */
const bareHost = (h: string) => h.toLowerCase().replace(/^www\./, "");

/** Rejects cross-site form posts (CSRF): the browser's Origin must match the host it posted to. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
    return bareHost(new URL(origin).host) === bareHost(host);
  } catch {
    return false;
  }
}

/** Removes line breaks and control characters so user text can't inject email headers. */
export const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
