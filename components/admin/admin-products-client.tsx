"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

interface ProductRow {
  id: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  stock_quantity: number;
  featured: boolean;
  categories?: { name: string } | null;
}

export function AdminProductsClient() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ products: ProductRow[] }>("/api/admin/products").then((res) => {
      if (res.success) setProducts(res.data.products);
      setLoading(false);
    });
  }, []);

  if (loading) return <Skeleton className="h-64 w-full rounded-2xl" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Product management</h1>
      <p className="text-sm text-muted-foreground">
        Edit inventory from the Inventory page. Use Supabase dashboard or extend
        this UI to add new products via POST /api/admin/products.
      </p>
      <div className="glass-card overflow-hidden rounded-2xl">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30 text-left text-muted-foreground">
              <th className="p-4 font-medium">Name</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-border/40">
                <td className="p-4">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.brand}</p>
                </td>
                <td className="p-4">
                  {(p.categories as { name: string } | null)?.name ?? "—"}
                </td>
                <td className="p-4">{formatPrice(Number(p.price))}</td>
                <td className="p-4">
                  {p.stock_quantity}
                  {p.featured && (
                    <Badge className="ml-2" variant="secondary">
                      Featured
                    </Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
