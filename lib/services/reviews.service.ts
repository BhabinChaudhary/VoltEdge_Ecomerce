import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

type Client = SupabaseClient<Database>;

export async function listProductReviews(supabase: Client, productId: string) {
  const { data, error } = await supabase
    .from("reviews")
    .select(`*, profiles ( full_name, avatar_url )`)
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function createReview(
  supabase: Client,
  userId: string,
  input: {
    productId: string;
    rating: number;
    title: string;
    body: string;
  }
) {
  const { data, error } = await supabase
    .from("reviews")
    .insert({
      user_id: userId,
      product_id: input.productId,
      rating: input.rating,
      title: input.title,
      body: input.body,
    })
    .select()
    .single();

  if (error) throw error;

  const { data: agg } = await supabase
    .from("reviews")
    .select("rating")
    .eq("product_id", input.productId);

  if (agg?.length) {
    const avg =
      agg.reduce((s, r) => s + r.rating, 0) / agg.length;
    await supabase
      .from("products")
      .update({
        rating: Math.round(avg * 10) / 10,
        review_count: agg.length,
      })
      .eq("id", input.productId);
  }

  return data;
}
