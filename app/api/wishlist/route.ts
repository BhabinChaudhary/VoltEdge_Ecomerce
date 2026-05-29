import { NextRequest } from "next/server";
import { z } from "zod";
import { requireAuth } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import {
  getWishlistProductIds,
  syncWishlist,
  toggleWishlistItem,
} from "@/lib/services/wishlist.service";
import { resolveProductUuid } from "@/lib/services/products.service";

const syncSchema = z.object({
  productIds: z.array(z.string()).max(200),
});

const toggleSchema = z.object({
  productId: z.string().min(1),
});

async function GET_handler() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const productIds = await getWishlistProductIds(supabase, auth.auth.userId);
    return jsonOk({ productIds });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load wishlist", 500);
  }
}

async function PUT_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = syncSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid payload", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const uuids: string[] = [];
  for (const id of parsed.data.productIds) {
    const uuid = await resolveProductUuid(id);
    if (uuid) uuids.push(uuid);
  }

  try {
    const productIds = await syncWishlist(supabase, auth.auth.userId, uuids);
    return jsonOk({ productIds });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to sync wishlist", 500);
  }
}

async function POST_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = toggleSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid payload", 400);
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const uuid = await resolveProductUuid(parsed.data.productId);
  if (!uuid) return jsonError("Product not found", 404);

  try {
    const added = await toggleWishlistItem(supabase, auth.auth.userId, uuid);
    const productIds = await getWishlistProductIds(supabase, auth.auth.userId);
    return jsonOk({ added, productIds });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to toggle wishlist", 500);
  }
}

export const GET = withRateLimit(GET_handler, "api/wishlist");
export const PUT = withRateLimit(PUT_handler, "api/wishlist");
export const POST = withRateLimit(POST_handler, "api/wishlist");
