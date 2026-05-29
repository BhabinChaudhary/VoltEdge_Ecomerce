import type { Metadata } from "next";
import { CheckoutPageClient } from "@/components/checkout/checkout-page-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your VoltEdge purchase with secure checkout.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
