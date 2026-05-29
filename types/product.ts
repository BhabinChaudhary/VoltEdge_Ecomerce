export type ProductCategory =
  | "refrigerators"
  | "tvs"
  | "laundry"
  | "kitchen"
  | "vacuums"
  | "climate"
  | "audio";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  shortDescription: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  trending?: boolean;
  tags: string[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  energyRating?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface FilterState {
  categories: ProductCategory[];
  brands: string[];
  priceMin: number;
  priceMax: number;
  minRating: number;
  inStockOnly: boolean;
  sort: "featured" | "price-asc" | "price-desc" | "rating" | "newest";
}
