"use client";

import { useEffect, useState } from "react";
import { StatCard } from "@/components/admin/stat-card";
import { SalesChart } from "@/components/admin/sales-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import { Skeleton } from "@/components/ui/skeleton";

interface Analytics {
  productCount: number;
  orderCount: number;
  customerCount: number;
  totalRevenue: number;
  revenue30d: number;
  recentOrders: {
    id: string;
    order_number: string;
    total: number;
    status: string;
    created_at: string;
    profiles?: { email: string } | null;
  }[];
  lowStock: {
    id: string;
    name: string;
    slug: string;
    stock_quantity: number;
  }[];
  chartData: { date: string; revenue: number }[];
}

export function AdminDashboardClient() {
  const [data, setData] = useState<Analytics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch<Analytics>("/api/admin/analytics").then((res) => {
      if (res.success) setData(res.data);
      else setError(res.error);
    });
  }, []);

  if (error) {
    return (
      <p className="text-destructive">
        {error}. Ensure you are signed in as an admin and Supabase is configured.
      </p>
    );
  }

  if (!data) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics overview</h1>
        <p className="mt-1 text-muted-foreground">
          Real-time metrics from your Supabase backend
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total revenue" value={formatPrice(data.totalRevenue)} />
        <StatCard
          label="Last 30 days"
          value={formatPrice(data.revenue30d)}
          sub="Captured orders"
        />
        <StatCard label="Orders" value={String(data.orderCount)} />
        <StatCard label="Customers" value={String(data.customerCount)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Sales trend</CardTitle>
          </CardHeader>
          <CardContent>
            <SalesChart data={data.chartData} />
          </CardContent>
        </Card>

        <Card className="glass-card border-border/50">
          <CardHeader>
            <CardTitle className="text-base">Low stock alert</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {data.lowStock.length === 0 ? (
                <li className="text-sm text-muted-foreground">All stock levels healthy</li>
              ) : (
                data.lowStock.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="truncate font-medium">{p.name}</span>
                    <span className="text-amber-600">{p.stock_quantity} left</span>
                  </li>
                ))
              )}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-border/50">
        <CardHeader>
          <CardTitle className="text-base">Recent orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 pr-4 font-medium">Order</th>
                  <th className="pb-3 pr-4 font-medium">Customer</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {data.recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border/40">
                    <td className="py-3 pr-4 font-mono text-xs">
                      {order.order_number}
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">
                      {(order.profiles as { email?: string } | null)?.email ?? "—"}
                    </td>
                    <td className="py-3 pr-4 capitalize">{order.status}</td>
                    <td className="py-3 text-right font-medium">
                      {formatPrice(Number(order.total))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
