"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import { Skeleton } from "@/components/ui/skeleton";
import type { OrderStatus } from "@/types/database";

interface OrderRow {
  id: string;
  order_number: string;
  status: OrderStatus;
  total: number;
  created_at: string;
  profiles?: { email: string; full_name: string | null } | null;
}

const STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
];

export function AdminOrdersClient() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ orders: OrderRow[] }>("/api/admin/orders").then((res) => {
      if (res.success) setOrders(res.data.orders);
      setLoading(false);
    });
  }, []);

  async function updateStatus(id: string, status: OrderStatus) {
    const res = await apiFetch(`/api/admin/orders?id=${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    if (res.success) {
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    }
  }

  if (loading) return <Skeleton className="h-64 w-full rounded-2xl" />;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Order management</h1>
      <div className="glass-card overflow-hidden rounded-2xl">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/30 text-left text-muted-foreground">
              <th className="p-4 font-medium">Order #</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Total</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border/40">
                <td className="p-4 font-mono text-xs">{order.order_number}</td>
                <td className="p-4">{order.profiles?.email ?? "—"}</td>
                <td className="p-4 text-muted-foreground">
                  {new Date(order.created_at).toLocaleDateString()}
                </td>
                <td className="p-4 font-medium">
                  {formatPrice(Number(order.total))}
                </td>
                <td className="p-4">
                  <Select
                    value={order.status}
                    onValueChange={(v) =>
                      updateStatus(order.id, v as OrderStatus)
                    }
                  >
                    <SelectTrigger className="h-9 w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {orders.length === 0 && (
          <p className="p-8 text-center text-muted-foreground">No orders yet</p>
        )}
      </div>
    </div>
  );
}
