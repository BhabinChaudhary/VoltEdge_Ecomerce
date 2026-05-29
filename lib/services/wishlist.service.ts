import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

type Client = SupabaseClient<Database>;

export async function getOrCreateWishlist(supabase: Client, userId: string) {
  const { data: existing } = await supabase
    .from("wishlists")
    .select("id")
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) return existing.id;

  const { data: created, error } = await supabase
    .from("wishlists")
    .insert({ user_id: userId })
    .select("id")
    .single();

  if (error) throw error;
  return created.id;
}

export async function getWishlistProductIds(supabase: Client, userId: string) {
  const wishlistId = await getOrCreateWishlist(supabase, userId);

  const { data, error } = await supabase
    .from("wishlist_items")
    .select("product_id, products ( legacy_id )")
    .eq("wishlist_id", wishlistId);

  if (error) throw error;

  return (
    (data ?? []) as {
      product_id: string;
      products: { legacy_id: string | null } | null;
    }[]
  ).map((row) => {
    const legacy = row.products?.legacy_id;
    return legacy ?? row.product_id;
  });
}

export async function syncWishlist(
  supabase: Client,
  userId: string,
  productUuids: string[]
) {
  const wishlistId = await getOrCreateWishlist(supabase, userId);
  await supabase.from("wishlist_items").delete().eq("wishlist_id", wishlistId);

  if (productUuids.length === 0) return [];

  await supabase.from("wishlist_items").insert(
    productUuids.map((product_id) => ({
      wishlist_id: wishlistId,
      product_id,
    }))
  );

  return getWishlistProductIds(supabase, userId);
}

export async function toggleWishlistItem(
  supabase: Client,
  userId: string,
  productUuid: string
) {
  const wishlistId = await getOrCreateWishlist(supabase, userId);

  const { data: existing } = await supabase
    .from("wishlist_items")
    .select("id")
    .eq("wishlist_id", wishlistId)
    .eq("product_id", productUuid)
    .maybeSingle();

  if (existing) {
    await supabase.from("wishlist_items").delete().eq("id", existing.id);
    return false;
  }

  await supabase.from("wishlist_items").insert({
    wishlist_id: wishlistId,
    product_id: productUuid,
  });
  return true;
}
