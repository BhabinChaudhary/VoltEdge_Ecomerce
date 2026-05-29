import { createClient } from "@/lib/supabase/server";
import { mapDbProductToProduct } from "@/lib/products/mapper";
import type { Product } from "@/types/product";
import { products as staticProducts, getProductBySlug as staticBySlug } from "@/lib/data/products";

const PRODUCT_SELECT = `
  *,
  categories ( slug )
`;

export async function listProducts(): Promise<Product[]> {
  const supabase = await createClient();
  if (!supabase) return staticProducts;

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .order("created_at", { ascending: false });

  if (error || !data?.length) return staticProducts;
  return data.map((row) =>
    mapDbProductToProduct(row as Parameters<typeof mapDbProductToProduct>[0])
  );
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const supabase = await createClient();
  if (!supabase) return staticBySlug(slug);

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return staticBySlug(slug);
  return mapDbProductToProduct(
    data as Parameters<typeof mapDbProductToProduct>[0]
  );
}

export async function resolveProductUuid(
  productIdOrLegacy: string
): Promise<string | null> {
  const supabase = await createClient();
  if (!supabase) return null;

  const { data: byLegacy } = await supabase
    .from("products")
    .select("id")
    .eq("legacy_id", productIdOrLegacy)
    .maybeSingle();

  if (byLegacy?.id) return byLegacy.id;

  const { data: byId } = await supabase
    .from("products")
    .select("id")
    .eq("id", productIdOrLegacy)
    .maybeSingle();

  return byId?.id ?? null;
}
