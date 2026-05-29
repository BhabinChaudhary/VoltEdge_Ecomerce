import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, rateLimitKey } from "@/lib/api/rate-limit";
import { jsonError } from "@/lib/api/response";

type RouteHandler = (
  request: NextRequest,
  context?: { params: Promise<Record<string, string>> }
) => Promise<NextResponse>;

export function withRateLimit(handler: RouteHandler, routeName: string): RouteHandler {
  return async (request, context) => {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "anonymous";

    const { allowed, remaining, resetAt } = checkRateLimit(
      rateLimitKey(ip, routeName)
    );

    if (!allowed) {
      return jsonError("Too many requests", 429);
    }

    const response = await handler(request, context);
    response.headers.set("X-RateLimit-Remaining", String(remaining));
    response.headers.set("X-RateLimit-Reset", String(resetAt));
    return response;
  };
}
