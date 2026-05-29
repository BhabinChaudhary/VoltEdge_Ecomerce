import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { createReview, listProductReviews } from "@/lib/services/reviews.service";
import { resolveProductUuid } from "@/lib/services/products.service";
import { createReviewSchema } from "@/lib/validations/reviews";

async function GET_handler(request: NextRequest) {
  const productId = request.nextUrl.searchParams.get("productId");
  if (!productId) return jsonError("productId is required", 400);

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const reviews = await listProductReviews(supabase, productId);
    return jsonOk({ reviews });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load reviews", 500);
  }
}

async function POST_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = createReviewSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid review", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const productUuid = await resolveProductUuid(parsed.data.productId);
  if (!productUuid) return jsonError("Product not found", 404);

  try {
    const review = await createReview(supabase, auth.auth.userId, {
      productId: productUuid,
      rating: parsed.data.rating,
      title: parsed.data.title,
      body: parsed.data.body,
    });
    return jsonOk({ review }, 201);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to create review", 500);
  }
}

export const GET = withRateLimit(GET_handler, "api/reviews");
export const POST = withRateLimit(POST_handler, "api/reviews");
