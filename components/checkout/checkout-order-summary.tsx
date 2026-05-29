"use client";

import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import type { OrderTotals } from "@/lib/payments/totals";
import { useCart } from "@/hooks/use-cart";

interface CheckoutOrderSummaryProps {
  totals: OrderTotals;
  loading?: boolean;
}

export function CheckoutOrderSummary({
  totals,
  loading,
}: CheckoutOrderSummaryProps) {
  const { cartLines } = useCart();

  return (
    <aside className="glass-card h-fit rounded-2xl border border-border/50 p-6 shadow-lg shadow-primary/5 lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold">Order summary</h2>
      <ul className={`mt-4 space-y-3 ${loading ? "opacity-60" : ""}`}>
        {cartLines.map((line) => {
          if (!line) return null;
          return (
            <li key={line.product.id} className="flex gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={line.product.images[0]}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-medium leading-snug">
                  {line.product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Qty {line.quantity}
                </p>
              </div>
              <p className="shrink-0 text-sm font-medium">
                {formatPrice(line.lineTotal)}
              </p>
            </li>
          );
        })}
      </ul>
      <Separator className="my-4" />
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Shipping</dt>
          <dd>
            {totals.shipping === 0 ? (
              <span className="text-emerald-600">Free</span>
            ) : (
              formatPrice(totals.shipping)
            )}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Estimated tax</dt>
          <dd>{formatPrice(totals.tax)}</dd>
        </div>
      </dl>
      <Separator className="my-4" />
      <div className="flex justify-between text-lg font-semibold">
        <span>Total</span>
        <span className="text-primary">{formatPrice(totals.total)}</span>
      </div>
      {totals.subtotal >= 999 && (
        <p className="mt-3 text-xs text-emerald-600">
          Free white-glove delivery applied
        </p>
      )}
    </aside>
  );
}
