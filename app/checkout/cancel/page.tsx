import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutCancelClient } from "@/components/checkout/checkout-cancel-client";

export const metadata: Metadata = {
  title: "Payment Cancelled",
  robots: { index: false },
};

export default function CheckoutCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-20 text-center">
          Loading…
        </div>
      }
    >
      <CheckoutCancelClient />
    </Suspense>
  );
}
