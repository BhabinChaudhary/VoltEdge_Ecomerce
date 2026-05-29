import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import type { OrderTotals } from "@/lib/payments/totals";
import type { ShippingAddress } from "@/types/payment";

type Client = SupabaseClient<Database>;

export async function createPendingPayment(
  supabase: Client,
  params: {
    orderId: string;
    userId: string;
    amount: number;
    sessionId: string;
  }
) {
  const { data, error } = await supabase
    .from("payments")
    .insert({
      order_id: params.orderId,
      user_id: params.userId,
      amount: params.amount,
      status: "pending",
      provider: "stripe",
      provider_reference: params.sessionId,
      metadata: {
        stripe_checkout_session_id: params.sessionId,
      },
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function capturePaymentFromStripe(
  supabase: Client,
  sessionId: string,
  paymentIntentId: string
) {
  const { data: payment, error } = await supabase
    .from("payments")
    .update({
      status: "captured",
      provider_reference: paymentIntentId,
      metadata: {
        stripe_checkout_session_id: sessionId,
        stripe_payment_intent_id: paymentIntentId,
      },
    })
    .eq("provider_reference", sessionId)
    .select()
    .maybeSingle();

  if (error) throw error;

  if (!payment) {
    const { data: byMeta } = await supabase
      .from("payments")
      .select("*")
      .contains("metadata", { stripe_checkout_session_id: sessionId })
      .maybeSingle();
    if (byMeta) {
      await supabase
        .from("payments")
        .update({
          status: "captured",
          provider_reference: paymentIntentId,
        })
        .eq("id", byMeta.id);
      return byMeta;
    }
  }

  return payment;
}

export async function getPaymentBySessionId(supabase: Client, sessionId: string) {
  const { data } = await supabase
    .from("payments")
    .select("*, orders (*)")
    .eq("provider_reference", sessionId)
    .maybeSingle();

  return data;
}
