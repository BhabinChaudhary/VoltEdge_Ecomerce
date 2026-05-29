"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Loader2,
  Package,
  Mail,
} from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import type { OrderConfirmation } from "@/types/payment";

export function CheckoutSuccessClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const clearCart = useCartStore((s) => s.clearCart);
  const [order, setOrder] = useState<OrderConfirmation | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing payment session.");
      return;
    }

    apiFetch<OrderConfirmation>(`/api/stripe/session?session_id=${sessionId}`)
      .then((res) => {
        if (res.success) {
          setOrder(res.data);
          clearCart();
        } else {
          setError(res.error);
        }
      });
  }, [sessionId, clearCart]);

  if (error) {
    return (
      <div className="container mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Unable to verify payment</h1>
        <p className="mt-2 text-muted-foreground">{error}</p>
        <Button variant="premium" className="mt-8" asChild>
          <Link href="/checkout">Return to checkout</Link>
        </Button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
        <p className="text-muted-foreground">Confirming your payment…</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15">
          <CheckCircle2 className="h-10 w-10 text-emerald-500" />
        </div>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">
          Payment successful
        </h1>
        <p className="mt-3 text-muted-foreground">
          Order <span className="font-mono font-medium text-foreground">{order.orderNumber}</span>{" "}
          is confirmed. A receipt was sent to {order.email}.
        </p>

        <div className="glass-card mx-auto mt-10 max-w-md rounded-2xl p-6 text-left">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Total paid</dt>
              <dd className="font-semibold text-primary">
                {formatPrice(order.totals.total)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Payment status</dt>
              <dd className="capitalize">{order.paymentStatus}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {order.invoiceUrl && (
            <Button variant="outline" asChild>
              <a
                href={order.invoiceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="h-4 w-4" />
                View invoice
              </a>
            </Button>
          )}
          <Button variant="premium" asChild>
            <Link href="/dashboard">
              <Package className="h-4 w-4" />
              Track order
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/products">Continue shopping</Link>
          </Button>
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Mail className="h-3.5 w-3.5" />
          Order tracking updates will be available in your account dashboard.
        </p>
      </motion.div>
    </div>
  );
}
