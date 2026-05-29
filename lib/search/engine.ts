import { products, brands } from "@/lib/data/products";
import { PREDICTIVE_QUERIES } from "@/lib/data/search-mock";
import {
  resolveCategoryFromQuery,
  SEARCH_CATEGORIES,
  productMatchesSearchCategory,
} from "@/lib/search/categories";
import { fuzzySimilarity, normalizeSearchText, tokenFuzzyScore } from "@/lib/search/fuzzy";
import type { Product } from "@/types/product";
import type {
  SearchIntent,
  SearchResult,
  SearchSuggestion,
  SearchCategoryId,
} from "@/types/search";

const SCORE_THRESHOLD = 0.35;

function scoreProduct(
  product: Product,
  query: string,
  categoryFilter: SearchCategoryId | null
): SearchResult | null {
  if (categoryFilter && !productMatchesSearchCategory(product.category, categoryFilter)) {
    return null;
  }

  const fields: { key: string; text: string; weight: number }[] = [
    { key: "name", text: product.name, weight: 1.2 },
    { key: "brand", text: product.brand, weight: 1 },
    { key: "shortDescription", text: product.shortDescription, weight: 0.9 },
    { key: "description", text: product.description, weight: 0.6 },
    { key: "tags", text: product.tags.join(" "), weight: 0.85 },
    { key: "category", text: product.category, weight: 0.7 },
  ];

  const matchedFields: string[] = [];
  let score = 0;

  for (const field of fields) {
    const fieldScore = tokenFuzzyScore(query, field.text);
    if (fieldScore > 0.5) matchedFields.push(field.key);
    score = Math.max(score, fieldScore * field.weight);
  }

  const fullBlob = [
    product.name,
    product.brand,
    product.shortDescription,
    product.tags.join(" "),
  ].join(" ");
  const blobScore = tokenFuzzyScore(query, fullBlob);
  score = Math.max(score, blobScore);

  if (fuzzySimilarity(query, product.name) > 0.75) {
    score = Math.max(score, 0.95);
    if (!matchedFields.includes("name")) matchedFields.push("name");
  }

  if (score < SCORE_THRESHOLD) return null;

  if (product.trending) score += 0.05;
  if (product.featured) score += 0.03;

  return { product, score, matchedFields };
}

export function parseSearchIntent(query: string): SearchIntent {
  const normalized = normalizeSearchText(query);
  const categoryId = resolveCategoryFromQuery(normalized);
  const keywords = normalized.split(" ").filter(Boolean);

  let priceHint: SearchIntent["priceHint"];
  if (/(premium|luxury|pro|flagship|best)/i.test(query)) priceHint = "premium";
  if (/(budget|cheap|affordable|deal)/i.test(query)) priceHint = "budget";

  const brandHint = brands.find((b) =>
    normalized.includes(b.toLowerCase())
  );

  return { categoryId: categoryId ?? undefined, keywords, priceHint, brandHint };
}

export function searchProducts(
  query: string,
  categoryFilter: SearchCategoryId | null = null,
  catalog: Product[] = products
): SearchResult[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) return [];

  return catalog
    .map((p) => scoreProduct(p, normalized, categoryFilter))
    .filter((r): r is SearchResult => r !== null)
    .sort((a, b) => b.score - a.score);
}

export function buildSuggestions(
  query: string,
  results: SearchResult[],
  limit = 8
): SearchSuggestion[] {
  const normalized = normalizeSearchText(query);
  const suggestions: SearchSuggestion[] = [];

  if (!normalized) return suggestions;

  for (const result of results.slice(0, 4)) {
    suggestions.push({
      id: `product-${result.product.id}`,
      text: result.product.name,
      type: "product",
      href: `/products/${result.product.slug}`,
    });
  }

  for (const cat of SEARCH_CATEGORIES) {
    if (
      cat.keywords.some((kw) => fuzzySimilarity(normalized, kw) > 0.7) ||
      fuzzySimilarity(normalized, cat.label) > 0.65
    ) {
      suggestions.push({
        id: `cat-${cat.id}`,
        text: cat.label,
        type: "category",
        categoryId: cat.id,
        href: `/products?category=${cat.productCategories[0]}`,
      });
    }
  }

  for (const brand of brands) {
    if (fuzzySimilarity(normalized, brand) > 0.72) {
      suggestions.push({
        id: `brand-${brand}`,
        text: brand,
        type: "brand",
        href: `/products?brand=${encodeURIComponent(brand)}`,
      });
    }
  }

  for (const predictive of PREDICTIVE_QUERIES) {
    if (
      predictive.startsWith(normalized) ||
      fuzzySimilarity(normalized, predictive) > 0.55
    ) {
      suggestions.push({
        id: `predict-${predictive}`,
        text: predictive,
        type: "query",
      });
    }
  }

  const seen = new Set<string>();
  return suggestions
    .filter((s) => {
      const key = s.text.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

export function getEmptyStateSuggestions(): SearchSuggestion[] {
  return SEARCH_CATEGORIES.map((cat) => ({
    id: `browse-${cat.id}`,
    text: `Browse ${cat.label}`,
    type: "category" as const,
    categoryId: cat.id,
    href: `/products?category=${cat.productCategories[0]}`,
  }));
}
