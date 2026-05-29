import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { listAllOrders } from "@/lib/services/orders.service";
import { updateOrderStatusSchema } from "@/lib/validations/orders";

async function GET_handler() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const orders = await listAllOrders(supabase);
    return jsonOk({ orders });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load orders", 500);
  }
}

async function PATCH_handler(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const orderId = request.nextUrl.searchParams.get("id");
  if (!orderId) return jsonError("Order id required", 400);

  const body = await request.json();
  const parsed = updateOrderStatusSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid status", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const { data, error } = await supabase
    .from("orders")
    .update({ status: parsed.data.status })
    .eq("id", orderId)
    .select()
    .single();

  if (error) return jsonError(error.message, 500);
  return jsonOk({ order: data });
}

export const GET = withRateLimit(GET_handler, "api/admin/orders");
export const PATCH = withRateLimit(PATCH_handler, "api/admin/orders");
