import { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import {
  createOrderFromCart,
  listUserOrders,
} from "@/lib/services/orders.service";
import { createOrderSchema } from "@/lib/validations/orders";

async function GET_handler() {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const orders = await listUserOrders(supabase, auth.auth.userId);
    return jsonOk({ orders });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load orders", 500);
  }
}

async function POST_handler(request: NextRequest) {
  const auth = await requireAuth();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid order payload", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const order = await createOrderFromCart(
      supabase,
      auth.auth.userId,
      parsed.data.shippingAddress,
      parsed.data.notes
    );
    return jsonOk({ order }, 201);
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to create order", 500);
  }
}

export const GET = withRateLimit(GET_handler, "api/orders");
export const POST = withRateLimit(POST_handler, "api/orders");
