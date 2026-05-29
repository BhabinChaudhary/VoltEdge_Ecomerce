import type { Product } from "@/types/product";
import type {
  AIRecommendation,
  SearchIntent,
  SearchResult,
} from "@/types/search";
import { products } from "@/lib/data/products";
import { mapSearchCategoryToProductCategories } from "@/lib/search/categories";

function uniqueById(items: Product[]): Product[] {
  const seen = new Set<string>();
  return items.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

function tagOverlap(a: Product, b: Product): number {
  return a.tags.filter((t) => b.tags.some((bt) => bt.toLowerCase() === t.toLowerCase()))
    .length;
}

export function buildAIRecommendations(
  query: string,
  results: SearchResult[],
  intent: SearchIntent | null,
  excludeIds: string[] = []
): AIRecommendation[] {
  const exclude = new Set(excludeIds);
  const top = results[0]?.product;
  const pool = results.map((r) => r.product).filter((p) => !exclude.has(p.id));

  const recommendations: AIRecommendation[] = [];

  if (top) {
    const related = uniqueById(
      products.filter(
        (p) =>
          p.category === top.category &&
          p.id !== top.id &&
          !exclude.has(p.id)
      )
    ).slice(0, 3);

    if (related.length > 0) {
      recommendations.push({
        id: "rec-related",
        kind: "related",
        title: "Related appliances",
        subtitle: `More in ${top.category.replace("-", " ")}`,
        products: related,
      });
    }

    const similar = uniqueById(
      products
        .filter((p) => p.id !== top.id && !exclude.has(p.id))
        .map((p) => ({ product: p, overlap: tagOverlap(top, p) }))
        .filter((x) => x.overlap > 0)
        .sort((a, b) => b.overlap - a.overlap)
        .map((x) => x.product)
    ).slice(0, 3);

    if (similar.length > 0) {
      recommendations.push({
        id: "rec-similar",
        kind: "similar",
        title: "Similar products",
        subtitle: "Based on features & tags",
        products: similar,
      });
    }

    const premium = uniqueById(
      products
        .filter(
          (p) =>
            p.category === top.category &&
            p.price > top.price &&
            p.inStock &&
            !exclude.has(p.id)
        )
        .sort((a, b) => a.price - b.price)
    ).slice(0, 3);

    if (premium.length > 0) {
      recommendations.push({
        id: "rec-premium",
        kind: "premium",
        title: "Premium upgrades",
        subtitle: "Elevate your setup",
        products: premium,
      });
    }
  }

  if (intent?.categoryId) {
    const cats = mapSearchCategoryToProductCategories(intent.categoryId);
    const intentProducts = uniqueById(
      products.filter(
        (p) => cats.includes(p.category) && p.inStock && !exclude.has(p.id)
      )
    )
      .sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0) || b.rating - a.rating)
      .slice(0, 4);

    if (intentProducts.length > 0) {
      recommendations.push({
        id: "rec-intent",
        kind: "intent",
        title: "Picked for your search",
        subtitle: query ? `Intent: "${query}"` : "Category match",
        products: intentProducts,
      });
    }
  }

  if (recommendations.length === 0 && pool.length > 0) {
    recommendations.push({
      id: "rec-fallback",
      kind: "intent",
      title: "You might also like",
      subtitle: "Curated for VoltEdge shoppers",
      products: pool.slice(0, 4),
    });
  }

  return recommendations.slice(0, 4);
}
