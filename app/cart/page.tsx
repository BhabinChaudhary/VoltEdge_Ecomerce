import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/cart-page-client";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review your VoltEdge cart and proceed to secure checkout.",
};

export default function CartPage() {
  return <CartPageClient />;
}
