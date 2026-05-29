import { NextRequest } from "next/server";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { env } from "@/lib/env";
import { getStripe } from "@/lib/stripe/server";
import { calculateOrderTotals } from "@/lib/payments/totals";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOrderById, buildLinesFromOrderItems } from "@/lib/services/orders.service";
import type { ShippingAddress } from "@/types/payment";

async function GET_handler(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id");
  if (!sessionId) {
    return jsonError("session_id is required", 400);
  }

  if (!env.isStripeConfigured) {
    return jsonError("Stripe not configured", 503);
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["payment_intent", "line_items"],
    });

    if (session.payment_status !== "paid") {
      return jsonError("Payment not completed", 402);
    }

    const orderId = session.metadata?.order_id;
    const orderNumber =
      session.metadata?.order_number ?? session.client_reference_id ?? "";
    const email =
      session.customer_details?.email ?? session.customer_email ?? "";

    let shippingAddress: ShippingAddress | Record<string, unknown> = {};
    try {
      shippingAddress = JSON.parse(
        session.metadata?.shipping_address ?? "{}"
      ) as ShippingAddress;
    } catch {
      shippingAddress = {};
    }

    let totals = calculateOrderTotals([]);
    let lines: Awaited<ReturnType<typeof buildLinesFromOrderItems>> = [];

    const supabase = createAdminClient();
    if (supabase && orderId) {
      const order = await getOrderById(supabase, orderId);
      if (order) {
        const row = order as {
          subtotal: number;
          tax: number;
          shipping: number;
          total: number;
          shipping_address: unknown;
        };
        lines = await buildLinesFromOrderItems(supabase, orderId);
        totals = {
          subtotal: Number(row.subtotal),
          tax: Number(row.tax),
          shipping: Number(row.shipping),
          total: Number(row.total),
          lineItems: lines,
        };
        shippingAddress =
          (row.shipping_address as ShippingAddress) ?? shippingAddress;
      }
    } else if (session.metadata?.line_items) {
      try {
        const parsed = JSON.parse(session.metadata.line_items) as {
          productId: string;
          quantity: number;
          unitPrice: number;
        }[];
        lines = parsed.map((p) => ({
          productId: p.productId,
          name: "Product",
          slug: "",
          unitPrice: p.unitPrice,
          quantity: p.quantity,
        }));
        totals = calculateOrderTotals(lines);
      } catch {
        /* metadata parse */
      }
    }

    const paymentIntent = session.payment_intent;
    const paymentIntentId =
      typeof paymentIntent === "string"
        ? paymentIntent
        : paymentIntent?.id;

    return jsonOk({
      orderNumber,
      orderId: orderId || undefined,
      email,
      status: "confirmed",
      paymentStatus: session.payment_status,
      totals,
      shippingAddress,
      createdAt: new Date().toISOString(),
      stripeSessionId: session.id,
      paymentIntentId,
      invoiceUrl: orderNumber
        ? `/api/invoice/${encodeURIComponent(orderNumber)}`
        : undefined,
    });
  } catch (e) {
    return jsonError(
      e instanceof Error ? e.message : "Failed to retrieve session",
      500
    );
  }
}

export const GET = withRateLimit(GET_handler, "api/stripe/session");
