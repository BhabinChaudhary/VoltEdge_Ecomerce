import type { Product, ProductCategory } from "@/types/product";

export type SearchCategoryId =
  | "tvs"
  | "refrigerators"
  | "washing-machines"
  | "air-conditioners"
  | "kitchen"
  | "smart-home";

export interface SearchCategory {
  id: SearchCategoryId;
  label: string;
  description: string;
  productCategories: ProductCategory[];
  keywords: string[];
}

export interface SearchResult {
  product: Product;
  score: number;
  matchedFields: string[];
}

export interface SearchSuggestion {
  id: string;
  text: string;
  type: "product" | "category" | "query" | "brand";
  href?: string;
  categoryId?: SearchCategoryId;
}

export type RecommendationKind =
  | "related"
  | "similar"
  | "premium"
  | "intent";

export interface AIRecommendation {
  id: string;
  kind: RecommendationKind;
  title: string;
  subtitle: string;
  products: Product[];
}

export interface SearchIntent {
  categoryId?: SearchCategoryId;
  keywords: string[];
  priceHint?: "budget" | "premium";
  brandHint?: string;
}

export interface SmartSearchState {
  query: string;
  debouncedQuery: string;
  activeCategory: SearchCategoryId | null;
  results: SearchResult[];
  suggestions: SearchSuggestion[];
  recommendations: AIRecommendation[];
  intent: SearchIntent | null;
  isSearching: boolean;
  selectedIndex: number;
}
