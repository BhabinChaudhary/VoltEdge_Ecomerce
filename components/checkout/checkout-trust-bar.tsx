import { Lock, ShieldCheck, CreditCard, Globe } from "lucide-react";

const items = [
  { icon: Lock, text: "256-bit SSL encryption" },
  { icon: ShieldCheck, text: "PCI DSS compliant via Stripe" },
  { icon: CreditCard, text: "Cards · Apple Pay · Google Pay" },
  { icon: Globe, text: "International payments" },
];

export function CheckoutTrustBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/40 pt-6 text-xs text-muted-foreground">
      {items.map(({ icon: Icon, text }) => (
        <span key={text} className="flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
          {text}
        </span>
      ))}
    </div>
  );
}
