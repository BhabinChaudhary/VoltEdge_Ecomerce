"use client";

import type { Product } from "@/types/product";
import { ProductCard } from "@/components/product/product-card";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-lg font-medium">No products found</p>
        <p className="mt-2 text-muted-foreground">
          Try adjusting your filters to see more results.
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      role="list"
      aria-label="Products"
    >
      {products.map((product, i) => (
        <div key={product.id} role="listitem">
          <ProductCard product={product} index={i} />
        </div>
      ))}
    </div>
  );
}
