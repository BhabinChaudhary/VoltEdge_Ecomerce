import type { DbProduct } from "@/types/database";
import type { Product, ProductCategory, ProductSpec } from "@/types/product";

export function mapDbProductToProduct(
  row: DbProduct & { categories?: { slug: string } | null }
): Product {
  const categorySlug =
    (row as DbProduct & { categories?: { slug: string } }).categories?.slug ??
    "kitchen";

  return {
    id: row.legacy_id ?? row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: categorySlug as ProductCategory,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    description: row.description,
    shortDescription: row.short_description,
    images: Array.isArray(row.images) ? row.images : [],
    rating: Number(row.rating),
    reviewCount: row.review_count,
    inStock: row.in_stock && row.stock_quantity > 0,
    featured: row.featured,
    trending: row.trending,
    tags: Array.isArray(row.tags) ? row.tags : [],
    specs: (Array.isArray(row.specs) ? row.specs : []) as ProductSpec[],
    energyRating: row.energy_rating ?? undefined,
    reviews: [],
  };
}
