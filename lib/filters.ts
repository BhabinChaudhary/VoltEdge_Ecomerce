import type { FilterState, Product } from "@/types/product";
import { priceRange } from "@/lib/data/products";

export const defaultFilters: FilterState = {
  categories: [],
  brands: [],
  priceMin: priceRange.min,
  priceMax: priceRange.max,
  minRating: 0,
  inStockOnly: false,
  sort: "featured",
};

export function filterProducts(
  products: Product[],
  filters: FilterState
): Product[] {
  let result = [...products];

  if (filters.categories.length > 0) {
    result = result.filter((p) => filters.categories.includes(p.category));
  }

  if (filters.brands.length > 0) {
    result = result.filter((p) => filters.brands.includes(p.brand));
  }

  result = result.filter(
    (p) => p.price >= filters.priceMin && p.price <= filters.priceMax
  );

  if (filters.minRating > 0) {
    result = result.filter((p) => p.rating >= filters.minRating);
  }

  if (filters.inStockOnly) {
    result = result.filter((p) => p.inStock);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result.reverse();
      break;
    default:
      result.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.rating - a.rating;
      });
  }

  return result;
}
