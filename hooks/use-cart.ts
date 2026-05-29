"use client";

import { useMemo } from "react";
import { getProductById } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function useCart() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  const cartLines = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProductById(item.productId);
          if (!product) return null;
          return { ...item, product, lineTotal: product.price * item.quantity };
        })
        .filter(Boolean),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => cartLines.reduce((sum, line) => sum + (line?.lineTotal ?? 0), 0),
    [cartLines]
  );

  return {
    items,
    cartLines,
    itemCount,
    subtotal,
    subtotalFormatted: formatPrice(subtotal),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };
}
