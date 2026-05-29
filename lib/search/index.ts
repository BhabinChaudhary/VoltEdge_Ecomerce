export {
  normalizeSearchText,
  levenshtein,
  fuzzySimilarity,
  tokenFuzzyScore,
} from "./fuzzy";
export {
  SEARCH_CATEGORIES,
  getSearchCategoryById,
  resolveCategoryFromQuery,
  productMatchesSearchCategory,
  mapSearchCategoryToProductCategories,
} from "./categories";
export {
  parseSearchIntent,
  searchProducts,
  buildSuggestions,
  getEmptyStateSuggestions,
} from "./engine";
export { buildAIRecommendations } from "./recommendations";
