import { NextResponse } from "next/server";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitOptions {
  /** Unique namespace per endpoint, e.g. "contact" or "register". */
  key: string;
  /** Maximum requests allowed within windowMs. */
  limit: number;
  /** Time window in milliseconds. */
  windowMs: number;
}

const store = new Map<string, RateLimitEntry>();
let lastCleanup = Date.now();
const CLEANUP_INTERVAL_MS = 60_000;

function cleanupExpired(now: number) {
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;
  for (const [k, entry] of store.entries()) {
    if (now >= entry.resetAt) {
      store.delete(k);
    }
  }
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

/**
 * Checks an in-memory fixed-window rate limit.
 * Returns a 429 NextResponse if exceeded, or null if the request is allowed.
 */
export function checkRateLimit(
  identifier: string,
  { key, limit, windowMs }: RateLimitOptions,
): NextResponse | null {
  const now = Date.now();
  cleanupExpired(now);

  const bucketKey = `${key}:${identifier}`;
  const existing = store.get(bucketKey);

  if (!existing || now >= existing.resetAt) {
    store.set(bucketKey, { count: 1, resetAt: now + windowMs });
    return null;
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000),
    );
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSeconds) },
      },
    );
  }

  existing.count += 1;
  return null;
}
