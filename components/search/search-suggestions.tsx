"use client";

import { Hash, Package, Sparkles, Tag } from "lucide-react";
import type { SearchSuggestion } from "@/types/search";
import { cn } from "@/lib/utils";

const TYPE_ICONS = {
  product: Package,
  category: Hash,
  query: Sparkles,
  brand: Tag,
};

interface SearchSuggestionsProps {
  suggestions: SearchSuggestion[];
  selectedIndex: number;
  startIndex?: number;
  onSelect: (suggestion: SearchSuggestion, index: number) => void;
  className?: string;
}

export function SearchSuggestions({
  suggestions,
  selectedIndex,
  startIndex = 0,
  onSelect,
  className,
}: SearchSuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <ul className={cn("space-y-0.5", className)} role="listbox" aria-label="Suggestions">
      {suggestions.map((suggestion, i) => {
        const globalIndex = startIndex + i;
        const Icon = TYPE_ICONS[suggestion.type];
        const selected = selectedIndex === globalIndex;

        return (
          <li key={suggestion.id}>
            <button
              type="button"
              id={`search-item-${globalIndex}`}
              role="option"
              aria-selected={selected}
              data-search-index={globalIndex}
              onClick={() => onSelect(suggestion, globalIndex)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all",
                selected
                  ? "bg-primary/15 ring-1 ring-primary/30"
                  : "hover:bg-muted/60"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  selected ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span className="flex-1 truncate">{suggestion.text}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {suggestion.type}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
