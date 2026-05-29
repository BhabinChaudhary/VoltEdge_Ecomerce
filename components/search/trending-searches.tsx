"use client";

import { TrendingUp } from "lucide-react";
import { TRENDING_SEARCHES } from "@/lib/data/search-mock";
import { cn } from "@/lib/utils";

interface TrendingSearchesProps {
  onSelect: (query: string) => void;
  className?: string;
}

export function TrendingSearches({ onSelect, className }: TrendingSearchesProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center gap-2 px-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <TrendingUp className="h-3.5 w-3.5 text-primary" />
        Trending
      </div>
      <div className="flex flex-wrap gap-2">
        {TRENDING_SEARCHES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => onSelect(term)}
            className="rounded-full border border-border/60 bg-muted/40 px-3.5 py-1.5 text-sm transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_color-mix(in_oklab,var(--primary)_25%,transparent)]"
          >
            {term}
          </button>
        ))}
      </div>
    </div>
  );
}
