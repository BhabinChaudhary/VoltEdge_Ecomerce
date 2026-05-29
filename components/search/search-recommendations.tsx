"use client";

import Link from "next/link";
import { Crown, Layers, Sparkles, Target } from "lucide-react";
import { ProductImage } from "@/components/shared/product-image";
import type { AIRecommendation, RecommendationKind } from "@/types/search";
import { formatPrice, cn } from "@/lib/utils";

const KIND_META: Record<
  RecommendationKind,
  { icon: React.ComponentType<{ className?: string }>; accent: string }
> = {
  related: { icon: Layers, accent: "text-primary" },
  similar: { icon: Sparkles, accent: "text-accent" },
  premium: { icon: Crown, accent: "text-amber-500" },
  intent: { icon: Target, accent: "text-emerald-500" },
};

interface SearchRecommendationsProps {
  recommendations: AIRecommendation[];
  className?: string;
}

export function SearchRecommendations({
  recommendations,
  className,
}: SearchRecommendationsProps) {
  if (recommendations.length === 0) return null;

  return (
    <div className={cn("space-y-4 border-t border-border/40 pt-4", className)}>
      <div className="flex items-center gap-2 px-1">
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          AI recommendations
        </span>
      </div>
      {recommendations.map((rec) => {
        const meta = KIND_META[rec.kind];
        const Icon = meta.icon;
        return (
          <section key={rec.id} className="space-y-2">
            <div className="flex items-center gap-2 px-1">
              <Icon className={cn("h-4 w-4", meta.accent)} />
              <div>
                <p className="text-sm font-medium">{rec.title}</p>
                <p className="text-xs text-muted-foreground">{rec.subtitle}</p>
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
              {rec.products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group flex w-[140px] shrink-0 flex-col overflow-hidden rounded-xl border border-border/50 bg-muted/20 transition-all hover:border-primary/40 hover:shadow-[0_0_20px_color-mix(in_oklab,var(--primary)_15%,transparent)]"
                >
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-0.5 p-2.5">
                    <p className="line-clamp-2 text-xs font-medium leading-snug">
                      {product.name}
                    </p>
                    <p className="text-xs font-semibold text-primary">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
