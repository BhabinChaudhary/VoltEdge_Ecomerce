"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CheckoutCancelClient() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="container mx-auto px-4 py-16 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-lg text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15">
          <AlertCircle className="h-8 w-8 text-amber-600" />
        </div>
        <h1 className="mt-6 text-2xl font-semibold">Payment cancelled</h1>
        <p className="mt-3 text-muted-foreground">
          No charge was made. Your cart is still saved — you can complete checkout
          when you&apos;re ready.
        </p>
        {sessionId && (
          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Session: {sessionId.slice(0, 20)}…
          </p>
        )}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button variant="premium" asChild>
            <Link href="/checkout">
              <RefreshCw className="h-4 w-4" />
              Try payment again
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/cart">
              <ArrowLeft className="h-4 w-4" />
              Back to cart
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
