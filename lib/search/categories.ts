import type { SearchCategory, SearchCategoryId } from "@/types/search";
import type { ProductCategory } from "@/types/product";

export const SEARCH_CATEGORIES: SearchCategory[] = [
  {
    id: "tvs",
    label: "TVs",
    description: "OLED, QLED & smart displays",
    productCategories: ["tvs", "audio"],
    keywords: ["tv", "television", "oled", "qled", "8k", "4k", "display", "bravia"],
  },
  {
    id: "refrigerators",
    label: "Refrigerators",
    description: "French door, flex & smart cooling",
    productCategories: ["refrigerators"],
    keywords: ["fridge", "refrigerator", "freezer", "cooling", "bespoke", "instaview"],
  },
  {
    id: "washing-machines",
    label: "Washing Machines",
    description: "Washers, dryers & laundry towers",
    productCategories: ["laundry"],
    keywords: ["washer", "dryer", "laundry", "wash", "washtower", "washing"],
  },
  {
    id: "air-conditioners",
    label: "Air Conditioners",
    description: "Climate control & air purification",
    productCategories: ["climate"],
    keywords: ["ac", "air conditioner", "hvac", "cooling", "purifier", "hepa", "climate"],
  },
  {
    id: "kitchen",
    label: "Kitchen Appliances",
    description: "Ovens, dishwashers & cooking",
    productCategories: ["kitchen"],
    keywords: ["oven", "dishwasher", "kitchen", "cook", "steam", "induction"],
  },
  {
    id: "smart-home",
    label: "Smart Home Devices",
    description: "Hubs, connectivity & automation",
    productCategories: ["audio"],
    keywords: ["smart", "hub", "matter", "wifi", "connected", "iot", "home"],
  },
];

export function getSearchCategoryById(
  id: SearchCategoryId
): SearchCategory | undefined {
  return SEARCH_CATEGORIES.find((c) => c.id === id);
}

export function resolveCategoryFromQuery(query: string): SearchCategoryId | null {
  const normalized = query.toLowerCase();
  for (const cat of SEARCH_CATEGORIES) {
    if (
      cat.keywords.some((kw) => normalized.includes(kw)) ||
      normalized.includes(cat.label.toLowerCase())
    ) {
      return cat.id;
    }
  }
  return null;
}

export function productMatchesSearchCategory(
  productCategory: ProductCategory,
  searchCategoryId: SearchCategoryId
): boolean {
  const searchCat = getSearchCategoryById(searchCategoryId);
  return searchCat?.productCategories.includes(productCategory) ?? false;
}

export function mapSearchCategoryToProductCategories(
  id: SearchCategoryId
): ProductCategory[] {
  return getSearchCategoryById(id)?.productCategories ?? [];
}
