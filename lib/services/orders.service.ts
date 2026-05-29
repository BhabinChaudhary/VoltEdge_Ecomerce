import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import type { CheckoutLineItem } from "@/lib/payments/totals";
import { calculateOrderTotals } from "@/lib/payments/totals";

type Client = SupabaseClient<Database>;

export function generateOrderNumber() {
  const year = new Date().getFullYear();
  const seq = Math.floor(1000 + Math.random() * 9000);
  return `VE-${year}-${seq}`;
}

export { calculateOrderTotals } from "@/lib/payments/totals";

export async function fulfillOrderAfterPayment(
  supabase: Client,
  orderId: string,
  paymentIntentId: string,
  sessionId: string
) {
  const { data: order, error: orderErr } = await supabase
    .from("orders")
    .select("id, status, user_id")
    .eq("id", orderId)
    .single();

  if (orderErr || !order) throw new Error("Order not found");

  if (order.status === "confirmed" || order.status === "delivered") {
    return order;
  }

  await supabase
    .from("orders")
    .update({ status: "confirmed" })
    .eq("id", orderId);

  const { data: items } = await supabase
    .from("order_items")
    .select("product_id, quantity")
    .eq("order_id", orderId);

  for (const item of items ?? []) {
    if (!item.product_id) continue;
    const { data: product } = await supabase
      .from("products")
      .select("stock_quantity")
      .eq("id", item.product_id)
      .single();

    if (product) {
      const nextQty = Math.max(0, product.stock_quantity - item.quantity);
      await supabase
        .from("products")
        .update({ stock_quantity: nextQty, in_stock: nextQty > 0 })
        .eq("id", item.product_id);
    }
  }

  const { data: cart } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", order.user_id)
    .maybeSingle();

  if (cart) {
    await supabase.from("cart_items").delete().eq("cart_id", cart.id);
  }

  await supabase
    .from("payments")
    .update({
      status: "captured",
      provider_reference: paymentIntentId,
      metadata: {
        stripe_checkout_session_id: sessionId,
        stripe_payment_intent_id: paymentIntentId,
      },
    })
    .eq("order_id", orderId);

  return order;
}

export async function getOrderById(supabase: Client, orderId: string) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items ( quantity, unit_price, product_snapshot ),
      payments ( status, provider_reference, metadata )
    `
    )
    .eq("id", orderId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getOrderByNumber(supabase: Client, orderNumber: string) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items ( quantity, unit_price, product_snapshot ),
      payments ( status, provider_reference, metadata )
    `
    )
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function buildLinesFromOrderItems(
  supabase: Client,
  orderId: string
): Promise<CheckoutLineItem[]> {
  const { data: items } = await supabase
    .from("order_items")
    .select("quantity, unit_price, product_snapshot")
    .eq("order_id", orderId);

  return (items ?? []).map((item) => {
    const snap = item.product_snapshot as {
      name?: string;
      slug?: string;
      productId?: string;
    };
    return {
      productId: snap.productId ?? "unknown",
      name: snap.name ?? "Product",
      slug: snap.slug ?? "",
      unitPrice: Number(item.unit_price),
      quantity: item.quantity,
    };
  });
}

// Legacy direct order creation (non-Stripe fallback)
import type { z } from "zod";
import type { shippingAddressSchema } from "@/lib/validations/orders";
import { getCartWithItems } from "@/lib/services/cart.service";

type ShippingAddress = z.infer<typeof shippingAddressSchema>;

export async function createOrderFromCart(
  supabase: Client,
  userId: string,
  shippingAddress: ShippingAddress,
  notes?: string
) {
  const { items } = await getCartWithItems(supabase, userId);

  if (!items.length) {
    throw new Error("Cart is empty");
  }

  type CartRow = {
    quantity: number;
    products: {
      id: string;
      name: string;
      slug: string;
      price: number;
      in_stock: boolean;
      stock_quantity: number;
    } | null;
  };

  const checkoutLines: CheckoutLineItem[] = [];
  for (const row of items as CartRow[]) {
    const product = row.products;
    if (!product?.in_stock || product.stock_quantity < row.quantity) {
      throw new Error(`Product unavailable: ${product?.name ?? "unknown"}`);
    }
    checkoutLines.push({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      unitPrice: Number(product.price),
      quantity: row.quantity,
    });
  }

  const totals = calculateOrderTotals(checkoutLines);
  const orderNumber = generateOrderNumber();

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      order_number: orderNumber,
      status: "confirmed",
      subtotal: totals.subtotal,
      tax: totals.tax,
      shipping: totals.shipping,
      total: totals.total,
      shipping_address: shippingAddress,
      notes: notes ?? null,
    })
    .select()
    .single();

  if (orderError) throw orderError;

  await supabase.from("order_items").insert(
    checkoutLines.map((line) => ({
      order_id: order.id,
      product_id: null,
      quantity: line.quantity,
      unit_price: line.unitPrice,
      product_snapshot: { name: line.name, slug: line.slug },
    }))
  );

  await supabase.from("payments").insert({
    order_id: order.id,
    user_id: userId,
    amount: totals.total,
    status: "captured",
    provider: "mock",
    provider_reference: `mock_${order.id.slice(0, 8)}`,
  });

  const { data: cart } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", userId)
    .single();

  if (cart) {
    await supabase.from("cart_items").delete().eq("cart_id", cart.id);
  }

  for (const line of checkoutLines) {
    const { data: product } = await supabase
      .from("products")
      .select("id, stock_quantity")
      .or(`legacy_id.eq.${line.productId},id.eq.${line.productId}`)
      .maybeSingle();

    if (product) {
      const nextQty = Math.max(0, product.stock_quantity - line.quantity);
      await supabase
        .from("products")
        .update({ stock_quantity: nextQty, in_stock: nextQty > 0 })
        .eq("id", product.id);
    }
  }

  return order;
}

export async function listUserOrders(supabase: Client, userId: string) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      order_items (
        quantity,
        unit_price,
        product_snapshot
      )
    `
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function listAllOrders(supabase: Client) {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
      *,
      profiles ( email, full_name ),
      order_items ( quantity, unit_price, product_snapshot )
    `
    )
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) throw error;
  return data ?? [];
}
