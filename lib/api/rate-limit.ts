/**
 * In-memory rate limit stub for development.
 * Replace with Redis / Upstash (@upstash/ratelimit) in production.
 */

const hits = new Map<string, { count: number; resetAt: number }>();

export interface RateLimitConfig {
  windowMs?: number;
  maxRequests?: number;
}

export function checkRateLimit(
  key: string,
  { windowMs = 60_000, maxRequests = 60 }: RateLimitConfig = {}
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    const resetAt = now + windowMs;
    hits.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: maxRequests - 1, resetAt };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: maxRequests - entry.count,
    resetAt: entry.resetAt,
  };
}

export function rateLimitKey(ip: string, route: string): string {
  return `${route}:${ip}`;
}
