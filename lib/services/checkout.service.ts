import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { env } from "@/lib/env";
import {
  calculateOrderTotals,
  toStripeAmount,
  type CheckoutLineItem,
} from "@/lib/payments/totals";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ShippingAddress } from "@/types/payment";
import { generateOrderNumber } from "@/lib/services/orders.service";

function buildStripeLineItems(
  lines: CheckoutLineItem[],
  totals: ReturnType<typeof calculateOrderTotals>
): Stripe.Checkout.SessionCreateParams.LineItem[] {
  const items: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map(
    (line) => ({
      price_data: {
        currency: "usd",
        unit_amount: toStripeAmount(line.unitPrice),
        product_data: {
          name: line.name,
          images: line.image ? [line.image] : undefined,
          metadata: { product_id: line.productId, slug: line.slug },
        },
      },
      quantity: line.quantity,
    })
  );

  if (totals.shipping > 0) {
    items.push({
      price_data: {
        currency: "usd",
        unit_amount: toStripeAmount(totals.shipping),
        product_data: { name: "Shipping" },
      },
      quantity: 1,
    });
  }

  if (totals.tax > 0) {
    items.push({
      price_data: {
        currency: "usd",
        unit_amount: toStripeAmount(totals.tax),
        product_data: { name: "Estimated tax" },
      },
      quantity: 1,
    });
  }

  return items;
}

export async function createStripeCheckoutSession(params: {
  userId: string | null;
  email: string;
  shippingAddress: ShippingAddress;
  lines: CheckoutLineItem[];
  notes?: string;
}) {
  const stripe = getStripe();
  const totals = calculateOrderTotals(params.lines);
  let orderId: string | undefined;
  let orderNumber: string | undefined;

  const supabase = (await createClient()) ?? createAdminClient();

  if (supabase && params.userId) {
    orderNumber = generateOrderNumber();

    const lineItemsDb = await Promise.all(
      params.lines.map(async (line) => {
        let { data } = await supabase
          .from("products")
          .select("id")
          .eq("legacy_id", line.productId)
          .maybeSingle();
        if (!data) {
          const byId = await supabase
            .from("products")
            .select("id")
            .eq("id", line.productId)
            .maybeSingle();
          data = byId.data;
        }
        return {
          product_id: data?.id ?? null,
          quantity: line.quantity,
          unit_price: line.unitPrice,
          product_snapshot: {
            name: line.name,
            slug: line.slug,
            productId: line.productId,
          },
        };
      })
    );

    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        user_id: params.userId,
        order_number: orderNumber,
        status: "pending",
        subtotal: totals.subtotal,
        tax: totals.tax,
        shipping: totals.shipping,
        total: totals.total,
        shipping_address: params.shippingAddress,
        notes: params.notes ?? null,
      })
      .select()
      .single();

    if (error) throw error;
    orderId = order.id;

    await supabase.from("order_items").insert(
      lineItemsDb.map((li) => ({ ...li, order_id: order.id }))
    );
  } else {
    orderNumber = generateOrderNumber();
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: params.email,
    client_reference_id: orderId ?? orderNumber,
    line_items: buildStripeLineItems(params.lines, totals),
    success_url: `${env.siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${env.siteUrl}/checkout/cancel?session_id={CHECKOUT_SESSION_ID}`,
    automatic_tax: { enabled: false },
    allow_promotion_codes: true,
    payment_method_types: ["card"],
    payment_method_options: {
      card: { request_three_d_secure: "automatic" },
    },
    billing_address_collection: "auto",
    payment_intent_data: {
      metadata: {
        order_id: orderId ?? "",
        order_number: orderNumber ?? "",
        user_id: params.userId ?? "",
      },
    },
    metadata: {
      order_id: orderId ?? "",
      order_number: orderNumber ?? "",
      user_id: params.userId ?? "",
      shipping_address: JSON.stringify(params.shippingAddress),
      line_items: JSON.stringify(
        params.lines.map((l) => ({
          productId: l.productId,
          quantity: l.quantity,
          unitPrice: l.unitPrice,
        }))
      ),
    },
  });

  if (!session.url) {
    throw new Error("Failed to create Stripe Checkout session");
  }

  if (supabase && params.userId && orderId) {
    await supabase.from("payments").insert({
      order_id: orderId,
      user_id: params.userId,
      amount: totals.total,
      status: "pending",
      provider: "stripe",
      provider_reference: session.id,
      metadata: {
        stripe_checkout_session_id: session.id,
      },
    });
  }

  return {
    sessionId: session.id,
    url: session.url,
    orderId,
    orderNumber,
    totals,
  };
}
