"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api/client-fetch";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductRow {
  id: string;
  name: string;
  slug: string;
  stock_quantity: number;
  in_stock: boolean;
  price: number;
}

export function AdminInventoryClient() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ products: ProductRow[] }>("/api/admin/products").then((res) => {
      if (res.success) setProducts(res.data.products);
      setLoading(false);
    });
  }, []);

  async function updateStock(id: string, stock_quantity: number) {
    const res = await apiFetch(`/api/admin/products?id=${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        stock_quantity,
        in_stock: stock_quantity > 0,
      }),
    });
    if (res.success) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? { ...p, stock_quantity, in_stock: stock_quantity > 0 }
            : p
        )
      );
    }
  }

  if (loading) return <Skeleton className="h-64 w-full rounded-2xl" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Inventory tracking</h1>
        <Button variant="outline" asChild>
          <Link href="/admin/products">Manage products</Link>
        </Button>
      </div>
      <div className="glass-card overflow-hidden rounded-2xl">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30 text-left text-muted-foreground">
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">SKU / Slug</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-border/40">
                <td className="p-4 font-medium">{p.name}</td>
                <td className="p-4 font-mono text-xs text-muted-foreground">
                  {p.slug}
                </td>
                <td className="p-4">
                  <Input
                    type="number"
                    min={0}
                    className="h-9 w-24"
                    defaultValue={p.stock_quantity}
                    onBlur={(e) =>
                      updateStock(p.id, parseInt(e.target.value, 10) || 0)
                    }
                  />
                </td>
                <td className="p-4">
                  <span
                    className={
                      p.in_stock
                        ? "text-emerald-600"
                        : "text-destructive"
                    }
                  >
                    {p.in_stock ? "In stock" : "Out of stock"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
