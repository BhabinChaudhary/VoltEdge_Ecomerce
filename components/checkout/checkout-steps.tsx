"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, label: "Shipping" },
  { id: 2, label: "Review" },
  { id: 3, label: "Payment" },
] as const;

export type CheckoutStep = (typeof STEPS)[number]["id"];

interface CheckoutStepsProps {
  current: CheckoutStep;
  className?: string;
}

export function CheckoutSteps({ current, className }: CheckoutStepsProps) {
  return (
    <nav
      aria-label="Checkout progress"
      className={cn("flex items-center justify-center gap-2 sm:gap-4", className)}
    >
      {STEPS.map((step, index) => {
        const done = current > step.id;
        const active = current === step.id;
        return (
          <div key={step.id} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold transition-all",
                  done && "border-primary bg-primary text-primary-foreground",
                  active &&
                    "border-primary bg-primary/10 text-primary shadow-[0_0_20px_color-mix(in_oklab,var(--primary)_25%,transparent)]",
                  !done &&
                    !active &&
                    "border-border text-muted-foreground"
                )}
              >
                {done ? <Check className="h-4 w-4" /> : step.id}
              </div>
              <span
                className={cn(
                  "hidden text-sm font-medium sm:inline",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div
                className={cn(
                  "h-0.5 w-8 sm:w-16 rounded-full transition-colors",
                  done ? "bg-primary" : "bg-border"
                )}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
