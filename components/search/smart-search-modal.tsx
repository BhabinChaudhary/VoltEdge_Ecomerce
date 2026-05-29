"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Command } from "lucide-react";
import { SearchInput } from "@/components/search/search-input";
import { SearchResultsPanel } from "@/components/search/search-results-panel";
import { SearchCategories } from "@/components/search/search-categories";
import { SearchHistoryPanel } from "@/components/search/search-history-panel";
import { TrendingSearches } from "@/components/search/trending-searches";
import { useSmartSearch } from "@/hooks/use-smart-search";
import { useSearchHistory } from "@/hooks/use-search-history";
import { useSearchKeyboard } from "@/hooks/use-search-keyboard";
import type { SearchSuggestion } from "@/types/search";
import { cn } from "@/lib/utils";

interface SmartSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SmartSearchModal({ open, onClose }: SmartSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    query,
    setQuery,
    activeCategory,
    setActiveCategory,
    results,
    suggestions,
    recommendations,
    isSearching,
    selectedIndex,
    setSelectedIndex,
    navigableCount,
  } = useSmartSearch();

  const { recent, addSearch, removeSearch, clearHistory } = useSearchHistory();

  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
    setQuery("");
    setActiveCategory(null);
  }, [open, setQuery, setActiveCategory]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNavigate = useCallback(
    (href: string, searchTerm?: string) => {
      if (searchTerm) addSearch(searchTerm);
      onClose();
      router.push(href);
    },
    [addSearch, onClose, router]
  );

  const handleConfirm = useCallback(() => {
    const q = query.trim();
    if (results[selectedIndex]) {
      const p = results[selectedIndex].product;
      handleNavigate(`/products/${p.slug}`, q || p.name);
      return;
    }
    const flatSuggestions = suggestions;
    const sug = flatSuggestions[selectedIndex];
    if (sug) {
      if (sug.href) {
        handleNavigate(sug.href, sug.text);
      } else {
        setQuery(sug.text);
        addSearch(sug.text);
      }
      return;
    }
    if (q) {
      addSearch(q);
      handleNavigate(`/products?q=${encodeURIComponent(q)}`, q);
    }
  }, [
    query,
    results,
    selectedIndex,
    suggestions,
    handleNavigate,
    setQuery,
    addSearch,
  ]);

  const handleSuggestionSelect = useCallback(
    (suggestion: SearchSuggestion) => {
      if (suggestion.href) {
        handleNavigate(suggestion.href, suggestion.text);
        return;
      }
      if (suggestion.categoryId) {
        setActiveCategory(suggestion.categoryId);
      }
      setQuery(suggestion.text);
    },
    [handleNavigate, setActiveCategory, setQuery]
  );

  useSearchKeyboard({
    open,
    onOpen: () => {},
    onClose,
    itemCount: navigableCount,
    selectedIndex,
    onSelectIndex: setSelectedIndex,
    onConfirm: handleConfirm,
  });

  useEffect(() => {
    const el = document.getElementById(`search-item-${selectedIndex}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  const showEmptyState = !query.trim() && !activeCategory;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-md"
            onClick={onClose}
            aria-hidden
          />

          <div className="fixed inset-0 z-[101] flex items-start justify-center px-4 pt-[max(1rem,10vh)] sm:px-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Smart search"
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={cn(
                "w-full max-w-2xl overflow-hidden rounded-3xl border border-border/50",
                "bg-[color-mix(in_oklab,var(--card)_75%,transparent)] shadow-2xl shadow-primary/10",
                "backdrop-blur-2xl ring-1 ring-white/10 dark:ring-white/5",
                "before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl",
                "before:bg-[radial-gradient(ellipse_80%_50%_at_50%_-30%,color-mix(in_oklab,var(--primary)_12%,transparent),transparent)]"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative p-4 sm:p-5">
                <SearchInput
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onClear={() => setQuery("")}
                  placeholder="Search TVs, fridges, smart home…"
                  aria-label="Search appliances"
                />

                <div className="mt-3 flex items-center justify-between gap-2 px-1 text-[11px] text-muted-foreground">
                  <span className="hidden items-center gap-1 sm:flex">
                    <kbd className="rounded-md border border-border/60 bg-muted/50 px-1.5 py-0.5 font-mono text-[10px]">
                      ↑↓
                    </kbd>
                    navigate
                    <kbd className="ml-2 rounded-md border border-border/60 bg-muted/50 px-1.5 py-0.5 font-mono text-[10px]">
                      ↵
                    </kbd>
                    select
                  </span>
                  <span className="flex items-center gap-1">
                    <Command className="h-3 w-3" />
                    <kbd className="rounded-md border border-border/60 bg-muted/50 px-1.5 py-0.5 font-mono text-[10px]">
                      K
                    </kbd>
                    to close
                  </span>
                </div>

                <div className="mt-4 border-t border-border/40 pt-4">
                  <SearchResultsPanel
                    query={query}
                    results={results}
                    suggestions={suggestions}
                    recommendations={recommendations}
                    isSearching={isSearching}
                    selectedIndex={selectedIndex}
                    onResultSelect={() => {
                      if (query.trim()) addSearch(query.trim());
                      onClose();
                    }}
                    onSuggestionSelect={handleSuggestionSelect}
                  />

                  {showEmptyState && (
                    <div className="space-y-6 px-1">
                      <SearchHistoryPanel
                        recent={recent}
                        onSelect={(term) => setQuery(term)}
                        onRemove={removeSearch}
                        onClear={clearHistory}
                      />
                      <TrendingSearches onSelect={(term) => setQuery(term)} />
                      <SearchCategories
                        activeId={activeCategory}
                        onSelect={setActiveCategory}
                      />
                    </div>
                  )}

                  {!showEmptyState && (
                    <div className="mt-4 px-1">
                      <SearchCategories
                        activeId={activeCategory}
                        onSelect={setActiveCategory}
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
