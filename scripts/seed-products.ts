/**
 * Seeds categories + products from lib/data/products.ts into Supabase.
 * Usage: npm run db:seed (requires .env.local with service role key)
 */
import { createClient } from "@supabase/supabase-js";
import { products, categories } from "../lib/data/products";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, serviceKey);

async function main() {
  const categoryMap = new Map<string, string>();

  for (const cat of categories) {
    const { data, error } = await supabase
      .from("categories")
      .upsert(
        {
          slug: cat.slug,
          name: cat.name,
          description: cat.description,
          image_url: cat.image,
        },
        { onConflict: "slug" }
      )
      .select("id, slug")
      .single();

    if (error) {
      console.error("Category error:", cat.slug, error.message);
      continue;
    }
    categoryMap.set(cat.slug, data.id);
    console.log("Category:", cat.slug);
  }

  for (const p of products) {
    const categoryId = categoryMap.get(p.category);
    if (!categoryId) {
      console.warn("Skip product, unknown category:", p.name);
      continue;
    }

    const { error } = await supabase.from("products").upsert(
      {
        legacy_id: p.id,
        slug: p.slug,
        category_id: categoryId,
        name: p.name,
        brand: p.brand,
        price: p.price,
        original_price: p.originalPrice ?? null,
        description: p.description,
        short_description: p.shortDescription,
        images: p.images,
        rating: p.rating,
        review_count: p.reviewCount,
        stock_quantity: p.inStock ? 25 : 0,
        in_stock: p.inStock,
        featured: p.featured ?? false,
        trending: p.trending ?? false,
        tags: p.tags,
        specs: p.specs,
        energy_rating: p.energyRating ?? null,
      },
      { onConflict: "slug" }
    );

    if (error) console.error("Product error:", p.slug, error.message);
    else console.log("Product:", p.slug);
  }

  console.log("Seed complete.");
}

main();
