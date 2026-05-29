"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { useCartStore } from "@/lib/store/cart-store";
import { apiFetch } from "@/lib/api/client-fetch";
import { env } from "@/lib/env";

export function useSyncCart() {
  const { user, loading } = useAuth();
  const items = useCartStore((s) => s.items);
  const synced = useRef(false);

  useEffect(() => {
    if (!env.isSupabaseConfigured || loading) return;

    if (!user) {
      synced.current = false;
      return;
    }

    async function sync() {
      if (!synced.current) {
        const remote = await apiFetch<{
          items: { productId: string; quantity: number }[];
        }>("/api/cart");

        if (remote.success && remote.data.items.length > 0) {
          const local = useCartStore.getState().items;
          if (local.length === 0) {
            useCartStore.setState({
              items: remote.data.items.map((i) => ({
                productId: i.productId,
                quantity: i.quantity,
              })),
            });
          }
        }
        synced.current = true;
      }

      await apiFetch("/api/cart", {
        method: "PUT",
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
    }

    const timer = window.setTimeout(sync, 600);
    return () => window.clearTimeout(timer);
  }, [user, loading, items]);
}
