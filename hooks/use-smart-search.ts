"use client";

import { useMemo, useState, useEffect } from "react";
import { products } from "@/lib/data/products";
import { mapSearchCategoryToProductCategories } from "@/lib/search/categories";
import { useDebounce } from "@/hooks/use-debounce";
import {
  buildSuggestions,
  getEmptyStateSuggestions,
  parseSearchIntent,
  searchProducts,
} from "@/lib/search/engine";
import { buildAIRecommendations } from "@/lib/search/recommendations";
import type { SearchCategoryId } from "@/types/search";

const SEARCH_DELAY_MS = 220;
const LOADING_MIN_MS = 180;

export function useSmartSearch() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<SearchCategoryId | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isSearching, setIsSearching] = useState(false);

  const debouncedQuery = useDebounce(query, SEARCH_DELAY_MS);

  const intent = useMemo(
    () => (debouncedQuery ? parseSearchIntent(debouncedQuery) : null),
    [debouncedQuery]
  );

  const effectiveCategory = activeCategory ?? intent?.categoryId ?? null;

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) {
      if (!effectiveCategory) return [];
      const cats = mapSearchCategoryToProductCategories(effectiveCategory);
      return products
        .filter((p) => cats.includes(p.category))
        .map((p) => ({
          product: p,
          score: 1,
          matchedFields: ["category"],
        }));
    }
    return searchProducts(debouncedQuery, effectiveCategory);
  }, [debouncedQuery, effectiveCategory]);

  const suggestions = useMemo(() => {
    if (!debouncedQuery.trim()) return getEmptyStateSuggestions();
    return buildSuggestions(debouncedQuery, results);
  }, [debouncedQuery, results]);

  const recommendations = useMemo(() => {
    if (!debouncedQuery.trim() && !effectiveCategory) return [];
    return buildAIRecommendations(
      debouncedQuery,
      results,
      intent,
      results.slice(0, 2).map((r) => r.product.id)
    );
  }, [debouncedQuery, results, intent, effectiveCategory]);

  useEffect(() => {
    if (!query.trim()) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const timer = window.setTimeout(() => setIsSearching(false), LOADING_MIN_MS);
    return () => window.clearTimeout(timer);
  }, [debouncedQuery, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [debouncedQuery, effectiveCategory]);

  const navigableCount = useMemo(() => {
    if (results.length > 0) return results.length;
    if (!debouncedQuery.trim()) return 0;
    return suggestions.length;
  }, [debouncedQuery, results.length, suggestions.length]);

  return {
    query,
    setQuery,
    debouncedQuery,
    activeCategory,
    setActiveCategory,
    effectiveCategory,
    results,
    suggestions,
    recommendations,
    intent,
    isSearching: !!query.trim() && (query !== debouncedQuery || isSearching),
    selectedIndex,
    setSelectedIndex,
    navigableCount,
  };
}
