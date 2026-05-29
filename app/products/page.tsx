import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsPageClient } from "@/components/product/products-page-client";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Browse premium electrical appliances with advanced filtering. TVs, kitchen, laundry, vacuums, and more.",
};

function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-16">
      <Skeleton className="h-10 w-64 mb-8" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[4/5] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsPageClient />
    </Suspense>
  );
}
