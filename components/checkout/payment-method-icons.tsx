import { CreditCard } from "lucide-react";

export function PaymentMethodIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex h-8 items-center rounded-md border border-border/60 bg-muted/40 px-2.5 text-[10px] font-bold tracking-wider">
        VISA
      </div>
      <div className="flex h-8 items-center rounded-md border border-border/60 bg-muted/40 px-2.5 text-[10px] font-bold tracking-wider">
        MC
      </div>
      <div className="flex h-8 items-center rounded-md border border-border/60 bg-muted/40 px-2.5 text-[10px] font-bold tracking-wider">
        AMEX
      </div>
      <div className="flex h-8 items-center gap-1 rounded-md border border-border/60 bg-muted/40 px-2.5 text-[10px] font-semibold">
        <span aria-hidden></span> Pay
      </div>
      <div className="flex h-8 items-center rounded-md border border-border/60 bg-muted/40 px-2.5 text-[10px] font-semibold text-muted-foreground">
        G Pay
      </div>
      <CreditCard className="h-5 w-5 text-muted-foreground" aria-hidden />
    </div>
  );
}
