import { Shield, Truck, RefreshCw, Headphones } from "lucide-react";

const badges = [
  {
    icon: Shield,
    title: "5-Year Warranty",
    description: "Comprehensive coverage on all flagship products",
  },
  {
    icon: Truck,
    title: "Free White-Glove Delivery",
    description: "Professional installation included on orders $999+",
  },
  {
    icon: RefreshCw,
    title: "30-Day Returns",
    description: "Hassle-free returns with prepaid shipping label",
  },
  {
    icon: Headphones,
    title: "24/7 Expert Support",
    description: "Dedicated appliance specialists ready to help",
  },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border/50 bg-muted/20 py-16" aria-label="Trust guarantees">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
