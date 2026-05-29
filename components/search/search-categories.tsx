"use client";

import {
  Tv,
  Refrigerator,
  WashingMachine,
  Wind,
  ChefHat,
  Home,
} from "lucide-react";
import { SEARCH_CATEGORIES } from "@/lib/search/categories";
import type { SearchCategoryId } from "@/types/search";
import { cn } from "@/lib/utils";

const ICONS: Record<SearchCategoryId, React.ComponentType<{ className?: string }>> = {
  tvs: Tv,
  refrigerators: Refrigerator,
  "washing-machines": WashingMachine,
  "air-conditioners": Wind,
  kitchen: ChefHat,
  "smart-home": Home,
};

interface SearchCategoriesProps {
  activeId: SearchCategoryId | null;
  onSelect: (id: SearchCategoryId | null) => void;
  className?: string;
}

export function SearchCategories({
  activeId,
  onSelect,
  className,
}: SearchCategoriesProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <p className="px-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Categories
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SEARCH_CATEGORIES.map((cat) => {
          const Icon = ICONS[cat.id];
          const active = activeId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(active ? null : cat.id)}
              className={cn(
                "flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-all duration-200",
                active
                  ? "border-primary/50 bg-primary/10 shadow-[0_0_24px_color-mix(in_oklab,var(--primary)_20%,transparent)]"
                  : "border-border/50 bg-muted/20 hover:border-primary/30 hover:bg-muted/40"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span className="text-sm font-medium leading-tight">{cat.label}</span>
              <span className="line-clamp-1 text-[11px] text-muted-foreground">
                {cat.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
