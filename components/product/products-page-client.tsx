"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { products } from "@/lib/data/products";
import { defaultFilters, filterProducts } from "@/lib/filters";
import { searchProducts } from "@/lib/search/engine";
import type { FilterState, ProductCategory } from "@/types/product";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { ProductFilters } from "@/components/product/product-filters";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function ProductsPageClient() {
  const searchParams = useSearchParams();
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialFilters = useMemo((): FilterState => {
    const category = searchParams.get("category") as ProductCategory | null;
    const brand = searchParams.get("brand");
    const featured = searchParams.get("featured") === "true";

    return {
      ...defaultFilters,
      categories: category ? [category] : [],
      brands: brand ? [brand] : [],
      sort: featured ? "featured" : defaultFilters.sort,
    };
  }, [searchParams]);

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const searchQuery = searchParams.get("q") ?? "";

  const filtered = useMemo(() => {
    let result = filterProducts(products, filters);
    if (searchParams.get("wishlist") === "true") {
      result = result.filter((p) => wishlistIds.includes(p.id));
    }
    if (searchQuery.trim()) {
      const hits = searchProducts(searchQuery, null, result);
      result = hits.map((h) => h.product);
    }
    return result;
  }, [filters, searchParams, wishlistIds, searchQuery]);

  const filterPanel = (
    <ProductFilters filters={filters} onChange={setFilters} />
  );

  return (
    <div className="container mx-auto px-4 py-10 lg:py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {searchParams.get("wishlist") === "true"
            ? "Your Wishlist"
            : searchQuery.trim()
              ? `Results for “${searchQuery}”`
              : "Shop All Products"}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""} available
        </p>
      </header>

      <div className="flex gap-8">
        <div className="hidden w-64 shrink-0 lg:block">{filterPanel}</div>

        <div className="flex-1 min-w-0">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">{filterPanel}</div>
              </SheetContent>
            </Sheet>
          </div>
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}
