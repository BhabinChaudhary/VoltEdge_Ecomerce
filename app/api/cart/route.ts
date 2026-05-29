import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import {
  getCartWithItems,
  syncCartItems,
  upsertCartItem,
} from "@/lib/services/cart.service";
import { cartPatchSchema, cartUpsertSchema } from "@/lib/validations/cart";
import { resolveProductUuid } from "@/lib/services/products.service";
import { mapDbProductToProduct } from "@/lib/products/mapper";

async function GET_handler() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const { items } = await getCartWithItems(supabase, auth.auth.userId);
    const mapped = (
      items as {
        quantity: number;
        products: Parameters<typeof mapDbProductToProduct>[0] | null;
      }[]
    )
      .map((row) => {
        const p = row.products;
        if (!p) return null;
        const product = mapDbProductToProduct(
          p as Parameters<typeof mapDbProductToProduct>[0]
        );
        return {
          productId: product.id,
          quantity: row.quantity,
          product,
        };
      })
      .filter(Boolean);

    return jsonOk({ items: mapped });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load cart", 500);
  }
}

async function PUT_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = cartUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid cart payload", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const resolved: { productId: string; quantity: number }[] = [];
    for (const item of parsed.data.items) {
      const uuid = await resolveProductUuid(item.productId);
      if (uuid) resolved.push({ productId: uuid, quantity: item.quantity });
    }
    await syncCartItems(supabase, auth.auth.userId, resolved);
    return GET_handler();
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to sync cart", 500);
  }
}

async function PATCH_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = cartPatchSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid payload", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const uuid = await resolveProductUuid(parsed.data.productId);
  if (!uuid) return jsonError("Product not found", 404);

  try {
    await upsertCartItem(
      supabase,
      auth.auth.userId,
      uuid,
      parsed.data.quantity
    );
    return GET_handler();
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to update cart", 500);
  }
}

export const GET = withRateLimit(GET_handler, "api/cart");
export const PUT = withRateLimit(PUT_handler, "api/cart");
export const PATCH = withRateLimit(PATCH_handler, "api/cart");
