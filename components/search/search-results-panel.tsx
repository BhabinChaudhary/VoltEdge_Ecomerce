"use client";

import { SearchResultItem } from "@/components/search/search-result-item";
import { SearchSuggestions } from "@/components/search/search-suggestions";
import { SearchRecommendations } from "@/components/search/search-recommendations";
import { SearchSkeleton } from "@/components/search/search-skeleton";
import type { AIRecommendation, SearchResult, SearchSuggestion } from "@/types/search";
import { cn } from "@/lib/utils";

interface SearchResultsPanelProps {
  query: string;
  results: SearchResult[];
  suggestions: SearchSuggestion[];
  recommendations: AIRecommendation[];
  isSearching: boolean;
  selectedIndex: number;
  onResultSelect: () => void;
  onSuggestionSelect: (suggestion: SearchSuggestion) => void;
  className?: string;
}

export function SearchResultsPanel({
  query,
  results,
  suggestions,
  recommendations,
  isSearching,
  selectedIndex,
  onResultSelect,
  onSuggestionSelect,
  className,
}: SearchResultsPanelProps) {
  const hasQuery = query.trim().length > 0;
  const showResults = results.length > 0 && (hasQuery || !isSearching);
  const showSuggestions =
    hasQuery && suggestions.length > 0 && results.length === 0;
  const showNoResults = hasQuery && !isSearching && results.length === 0;

  return (
    <div
      className={cn("max-h-[min(52vh,420px)] overflow-y-auto overscroll-contain", className)}
      role="listbox"
      aria-label="Search results"
    >
      {isSearching && hasQuery && <SearchSkeleton rows={3} />}

      {!isSearching && showResults && (
        <div className="space-y-1 px-1 py-1">
          <p className="px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Products · {results.length}
          </p>
          {results.map((result, i) => (
            <SearchResultItem
              key={result.product.id}
              id={`search-item-${i}`}
              result={result}
              index={i}
              selected={selectedIndex === i}
              onSelect={onResultSelect}
            />
          ))}
        </div>
      )}

      {!isSearching && showSuggestions && (
        <div className="px-1 py-1">
          <p className="px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Suggestions
          </p>
          <SearchSuggestions
            suggestions={suggestions}
            selectedIndex={selectedIndex}
            onSelect={(s) => onSuggestionSelect(s)}
          />
        </div>
      )}

      {showNoResults && (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          No appliances found. Try a different term or browse categories below.
        </p>
      )}

      {!isSearching && hasQuery && recommendations.length > 0 && (
        <SearchRecommendations
          recommendations={recommendations}
          className="px-2"
        />
      )}
    </div>
  );
}
