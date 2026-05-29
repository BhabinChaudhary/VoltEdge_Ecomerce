import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth/guards";
import { jsonOk, jsonError } from "@/lib/api/response";
import { withRateLimit } from "@/lib/api/handler";
import { createClient } from "@/lib/supabase/server";
import { listProductsAdmin } from "@/lib/services/admin.service";
import { adminProductSchema } from "@/lib/validations/products";

async function GET_handler() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  try {
    const products = await listProductsAdmin(supabase);
    return jsonOk({ products });
  } catch (e) {
    return jsonError(e instanceof Error ? e.message : "Failed to load products", 500);
  }
}

async function POST_handler(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const body = await request.json();
  const parsed = adminProductSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid product", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const { data, error } = await supabase
    .from("products")
    .insert({
      slug: parsed.data.slug,
      category_id: parsed.data.category_id,
      name: parsed.data.name,
      brand: parsed.data.brand,
      price: parsed.data.price,
      original_price: parsed.data.original_price ?? null,
      legacy_id: null,
      description: parsed.data.description ?? "",
      short_description: parsed.data.short_description ?? "",
      images: parsed.data.images ?? [],
      tags: parsed.data.tags ?? [],
      specs: parsed.data.specs ?? [],
      rating: 0,
      review_count: 0,
      stock_quantity: parsed.data.stock_quantity ?? 0,
      in_stock: parsed.data.in_stock ?? true,
      featured: parsed.data.featured ?? false,
      trending: parsed.data.trending ?? false,
      energy_rating: parsed.data.energy_rating ?? null,
    })
    .select()
    .single();

  if (error) return jsonError(error.message, 500);
  return jsonOk({ product: data }, 201);
}

async function PATCH_handler(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const productId = request.nextUrl.searchParams.get("id");
  if (!productId) return jsonError("Product id required", 400);

  const body = await request.json();
  const parsed = adminProductSchema.partial().safeParse(body);
  if (!parsed.success) {
    return jsonError("Invalid product", 400, parsed.error.flatten());
  }

  const supabase = await createClient();
  if (!supabase) return jsonError("Supabase not configured", 503);

  const { data, error } = await supabase
    .from("products")
    .update(parsed.data)
    .eq("id", productId)
    .select()
    .single();

  if (error) return jsonError(error.message, 500);
  return jsonOk({ product: data });
}

export const GET = withRateLimit(GET_handler, "api/admin/products");
export const POST = withRateLimit(POST_handler, "api/admin/products");
export const PATCH = withRateLimit(PATCH_handler, "api/admin/products");
