"use client";

import { useEffect, useRef } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { apiFetch } from "@/lib/api/client-fetch";
import { env } from "@/lib/env";

export function useSyncWishlist() {
  const { user, loading } = useAuth();
  const productIds = useWishlistStore((s) => s.productIds);
  const synced = useRef(false);

  useEffect(() => {
    if (!env.isSupabaseConfigured || loading) return;
    if (!user) {
      synced.current = false;
      return;
    }

    async function sync() {
      if (!synced.current) {
        const remote = await apiFetch<{ productIds: string[] }>("/api/wishlist");
        if (remote.success && remote.data.productIds.length > 0) {
          const local = useWishlistStore.getState().productIds;
          if (local.length === 0) {
            useWishlistStore.setState({ productIds: remote.data.productIds });
          }
        }
        synced.current = true;
      }

      await apiFetch("/api/wishlist", {
        method: "PUT",
        body: JSON.stringify({ productIds }),
      });
    }

    const timer = window.setTimeout(sync, 600);
    return () => window.clearTimeout(timer);
  }, [user, loading, productIds]);
}
