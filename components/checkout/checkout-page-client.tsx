"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Loader2, Lock } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateOrderTotals } from "@/lib/payments/totals";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import { env } from "@/lib/env";
import {
  CheckoutSteps,
  type CheckoutStep,
} from "@/components/checkout/checkout-steps";
import { CheckoutOrderSummary } from "@/components/checkout/checkout-order-summary";
import { CheckoutTrustBar } from "@/components/checkout/checkout-trust-bar";
import { PaymentMethodIcons } from "@/components/checkout/payment-method-icons";
import type { ShippingAddress } from "@/types/payment";

const stepVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

export function CheckoutPageClient() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const { cartLines, items } = useCart();
  const [step, setStep] = useState<CheckoutStep>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [shipping, setShipping] = useState<ShippingAddress & { email: string }>({
    email: profile?.email ?? "",
    fullName: profile?.full_name ?? "",
    line1: "",
    line2: "",
    city: "",
    state: "CA",
    postalCode: "",
    country: "US",
    phone: "",
  });

  const checkoutLines = useMemo(
    () =>
      cartLines
        .filter(Boolean)
        .map((line) => ({
          productId: line!.product.id,
          name: line!.product.name,
          slug: line!.product.slug,
          image: line!.product.images[0],
          unitPrice: line!.product.price,
          quantity: line!.quantity,
        })),
    [cartLines]
  );

  const totals = useMemo(
    () => calculateOrderTotals(checkoutLines),
    [checkoutLines]
  );

  if (cartLines.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">
          Add appliances before checkout.
        </p>
        <Button variant="premium" className="mt-6" asChild>
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    );
  }

  async function startStripeCheckout() {
    setError(null);
    setSubmitting(true);

    const payload = {
      email: shipping.email,
      shippingAddress: {
        fullName: shipping.fullName,
        line1: shipping.line1,
        line2: shipping.line2,
        city: shipping.city,
        state: shipping.state,
        postalCode: shipping.postalCode,
        country: shipping.country,
        phone: shipping.phone,
      },
      items: items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
    };

    const res = await apiFetch<{ url: string }>(
      "/api/stripe/checkout-session",
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );

    setSubmitting(false);

    if (!res.success) {
      setError(res.error);
      return;
    }

    window.location.href = res.data.url;
  }

  function validateShipping() {
    if (!shipping.email || !shipping.fullName || !shipping.line1) {
      setError("Please complete all required fields.");
      return false;
    }
    setError(null);
    return true;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to cart
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lock className="h-4 w-4 text-primary" />
            Secure checkout
          </div>
        </div>

        <h1 className="text-center text-3xl font-semibold tracking-tight">
          Checkout
        </h1>
        <CheckoutSteps current={step} className="mt-8" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.section
                  key="shipping"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl border border-border/50 p-6 sm:p-8"
                >
                  <h2 className="text-lg font-semibold">Shipping details</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Where should we deliver your order?
                  </p>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={shipping.email}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, email: e.target.value }))
                        }
                        autoComplete="email"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="fullName">Full name</Label>
                      <Input
                        id="fullName"
                        required
                        value={shipping.fullName}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            fullName: e.target.value,
                          }))
                        }
                        autoComplete="name"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="line1">Address</Label>
                      <Input
                        id="line1"
                        required
                        value={shipping.line1}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, line1: e.target.value }))
                        }
                        autoComplete="street-address"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="line2">Apartment, suite, etc. (optional)</Label>
                      <Input
                        id="line2"
                        value={shipping.line2 ?? ""}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, line2: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        required
                        value={shipping.city}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, city: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        required
                        value={shipping.state}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, state: e.target.value }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">ZIP code</Label>
                      <Input
                        id="postalCode"
                        required
                        value={shipping.postalCode}
                        onChange={(e) =>
                          setShipping((s) => ({
                            ...s,
                            postalCode: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (optional)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={shipping.phone ?? ""}
                        onChange={(e) =>
                          setShipping((s) => ({ ...s, phone: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                  {error && (
                    <p className="mt-4 text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}
                  <Button
                    type="button"
                    variant="premium"
                    className="mt-8 w-full sm:w-auto"
                    onClick={() => {
                      if (validateShipping()) setStep(2);
                    }}
                  >
                    Continue to review
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.section>
              )}

              {step === 2 && (
                <motion.section
                  key="review"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl border border-border/50 p-6 sm:p-8"
                >
                  <h2 className="text-lg font-semibold">Review order</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Confirm shipping and items before payment.
                  </p>
                  <div className="mt-6 rounded-xl bg-muted/40 p-4 text-sm">
                    <p className="font-medium">{shipping.fullName}</p>
                    <p className="mt-1 text-muted-foreground">{shipping.email}</p>
                    <p className="mt-2 text-muted-foreground">
                      {shipping.line1}
                      {shipping.line2 ? `, ${shipping.line2}` : ""}
                      <br />
                      {shipping.city}, {shipping.state} {shipping.postalCode}
                    </p>
                    <Button
                      type="button"
                      variant="link"
                      className="mt-2 h-auto p-0 text-primary"
                      onClick={() => setStep(1)}
                    >
                      Edit shipping
                    </Button>
                  </div>
                  <ul className="mt-6 divide-y divide-border/50">
                    {checkoutLines.map((line) => (
                      <li
                        key={line.productId}
                        className="flex justify-between py-3 text-sm"
                      >
                        <span>
                          {line.name} × {line.quantity}
                        </span>
                        <span className="font-medium">
                          {formatPrice(line.unitPrice * line.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button variant="premium" onClick={() => setStep(3)}>
                      Continue to payment
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.section>
              )}

              {step === 3 && (
                <motion.section
                  key="payment"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-2xl border border-border/50 p-6 sm:p-8"
                >
                  <h2 className="text-lg font-semibold">Secure payment</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    You&apos;ll complete payment on Stripe&apos;s encrypted checkout.
                    Cards, Apple Pay, and Google Pay are supported.
                  </p>
                  <div className="mt-6">
                    <PaymentMethodIcons />
                  </div>
                  {!env.isStripeConfigured && (
                    <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
                      Stripe is not configured. Add keys from{" "}
                      <code className="text-xs">.env.example</code> to enable
                      payments.
                    </div>
                  )}
                  {error && (
                    <p className="mt-4 text-sm text-destructive" role="alert">
                      {error}
                    </p>
                  )}
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button
                      variant="premium"
                      size="lg"
                      className="flex-1"
                      disabled={submitting || !env.isStripeConfigured}
                      onClick={() => {
                        if (!user && env.isSupabaseConfigured) {
                          router.push("/auth/login?redirect=/checkout");
                          return;
                        }
                        startStripeCheckout();
                      }}
                    >
                      {submitting && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      )}
                      Pay {formatPrice(totals.total)} with Stripe
                    </Button>
                  </div>
                  <CheckoutTrustBar />
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          <CheckoutOrderSummary totals={totals} loading={submitting} />
        </div>
      </div>
    </div>
  );
}
