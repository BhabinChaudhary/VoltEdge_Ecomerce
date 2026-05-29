"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/components/providers/auth-provider";
import { useSyncCart } from "@/hooks/use-sync-cart";
import { useSyncWishlist } from "@/hooks/use-sync-wishlist";

function SyncBridge() {
  useSyncCart();
  useSyncWishlist();
  return null;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <SyncBridge />
      {children}
    </AuthProvider>
  );
}
