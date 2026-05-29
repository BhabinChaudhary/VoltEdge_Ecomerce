import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";
import { resolveProductUuid } from "@/lib/services/products.service";

type Client = SupabaseClient<Database>;

export async function getOrCreateCart(supabase: Client, userId: string) {
  const { data: existing } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) return existing.id;

  const { data: created, error } = await supabase
    .from("carts")
    .insert({ user_id: userId })
    .select("id")
    .single();

  if (error) throw error;
  return created.id;
}

export async function getCartWithItems(supabase: Client, userId: string) {
  const cartId = await getOrCreateCart(supabase, userId);

  const { data: items, error } = await supabase
    .from("cart_items")
    .select(
      `
      id,
      quantity,
      product_id,
      products (
        id,
        legacy_id,
        slug,
        name,
        brand,
        price,
        original_price,
        short_description,
        images,
        in_stock,
        stock_quantity,
        categories ( slug )
      )
    `
    )
    .eq("cart_id", cartId);

  if (error) throw error;
  return { cartId, items: items ?? [] };
}

export async function syncCartItems(
  supabase: Client,
  userId: string,
  items: { productId: string; quantity: number }[]
) {
  const cartId = await getOrCreateCart(supabase, userId);

  await supabase.from("cart_items").delete().eq("cart_id", cartId);

  for (const item of items) {
    const uuid = await resolveProductUuid(item.productId);
    if (!uuid) continue;

    await supabase.from("cart_items").insert({
      cart_id: cartId,
      product_id: uuid,
      quantity: item.quantity,
    });
  }

  return getCartWithItems(supabase, userId);
}

export async function upsertCartItem(
  supabase: Client,
  userId: string,
  productUuid: string,
  quantity: number
) {
  const cartId = await getOrCreateCart(supabase, userId);

  if (quantity <= 0) {
    await supabase
      .from("cart_items")
      .delete()
      .eq("cart_id", cartId)
      .eq("product_id", productUuid);
    return;
  }

  const { data: existing } = await supabase
    .from("cart_items")
    .select("id")
    .eq("cart_id", cartId)
    .eq("product_id", productUuid)
    .maybeSingle();

  if (existing) {
    await supabase
      .from("cart_items")
      .update({ quantity })
      .eq("id", existing.id);
  } else {
    await supabase.from("cart_items").insert({
      cart_id: cartId,
      product_id: productUuid,
      quantity,
    });
  }
}
