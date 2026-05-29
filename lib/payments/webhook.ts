import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { fulfillOrderAfterPayment, buildLinesFromOrderItems } from "@/lib/services/orders.service";
import { calculateOrderTotals } from "@/lib/payments/totals";
import { sendOrderConfirmationEmail } from "@/lib/payments/email";
import type { ShippingAddress } from "@/types/payment";

export async function handleStripeWebhookEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
      await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
      break;
    case "checkout.session.expired":
      await handleCheckoutExpired(event.data.object as Stripe.Checkout.Session);
      break;
    case "payment_intent.payment_failed":
      console.warn("[stripe] payment failed:", (event.data.object as Stripe.PaymentIntent).id);
      break;
    default:
      break;
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.order_id;
  const orderNumber = session.metadata?.order_number ?? session.client_reference_id;
  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id;

  if (!paymentIntentId) {
    throw new Error("Missing payment_intent on checkout session");
  }

  const supabase = createAdminClient();
  const email =
    session.customer_details?.email ?? session.customer_email ?? "";

  if (supabase && orderId) {
    await fulfillOrderAfterPayment(
      supabase,
      orderId,
      paymentIntentId,
      session.id
    );

    const order = await supabase
      .from("orders")
      .select("*")
      .eq("id", orderId)
      .single();

    if (order.data) {
      const lines = await buildLinesFromOrderItems(supabase, orderId);
      const totals = calculateOrderTotals(lines);
      const shippingAddress = JSON.parse(
        session.metadata?.shipping_address ??
          JSON.stringify(order.data.shipping_address)
      ) as ShippingAddress;

      const stripe = getStripe();
      const pi = await stripe.paymentIntents.retrieve(paymentIntentId);
      const charge = pi.latest_charge;
      let receiptUrl: string | undefined;
      if (typeof charge === "string") {
        const ch = await stripe.charges.retrieve(charge);
        receiptUrl = ch.receipt_url ?? undefined;
      }

      await sendOrderConfirmationEmail({
        orderNumber: order.data.order_number,
        issuedAt: new Date().toISOString(),
        customerEmail: email,
        customerName: shippingAddress.fullName ?? "Customer",
        shippingAddress,
        lines,
        totals: {
          subtotal: Number(order.data.subtotal),
          tax: Number(order.data.tax),
          shipping: Number(order.data.shipping),
          total: Number(order.data.total),
          lineItems: lines,
        },
        paymentStatus: "Paid",
        stripeReceiptUrl: receiptUrl,
      });
    }
    return;
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[stripe] Checkout completed (no DB order)", {
      orderNumber,
      sessionId: session.id,
      email,
    });
  }
}

async function handleCheckoutExpired(session: Stripe.Checkout.Session) {
  const orderId = session.metadata?.order_id;
  const supabase = createAdminClient();

  if (supabase && orderId) {
    await supabase
      .from("orders")
      .update({ status: "cancelled" })
      .eq("id", orderId)
      .eq("status", "pending");

    await supabase
      .from("payments")
      .update({ status: "failed" })
      .eq("order_id", orderId)
      .eq("status", "pending");
  }
}
