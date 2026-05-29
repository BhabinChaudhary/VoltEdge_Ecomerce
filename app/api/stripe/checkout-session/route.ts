import { NextRequest } from "next/server";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { env } from "@/lib/env";
import { createCheckoutSessionSchema } from "@/lib/validations/stripe";
import { resolveCheckoutLines } from "@/lib/payments/resolve-cart";
import { createStripeCheckoutSession } from "@/lib/services/checkout.service";
import { getSessionUser } from "@/lib/auth/session";

async function POST_handler(request: NextRequest) {
  if (!env.isStripeConfigured) {
    return jsonError(
      "Stripe is not configured. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.",
      503
    );
  }

  const body = await request.json();
  const parsed = createCheckoutSessionSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid checkout payload", 400, parsed.error.flatten());
  }

  const user = await getSessionUser();
  const userId = user?.id ?? null;

  if (!userId && !parsed.data.items?.length) {
    return jsonError("Sign in or provide cart items", 401);
  }

  try {
    const lines = await resolveCheckoutLines(userId, parsed.data.items);

    if (lines.length === 0) {
      return jsonError("Cart is empty", 400);
    }

    const result = await createStripeCheckoutSession({
      userId,
      email: parsed.data.email,
      shippingAddress: parsed.data.shippingAddress,
      lines,
      notes: parsed.data.notes,
    });

    return jsonOk(result);
  } catch (e) {
    return jsonError(
      e instanceof Error ? e.message : "Failed to create checkout session",
      500
    );
  }
}

export const POST = withRateLimit(POST_handler, "api/stripe/checkout-session");
