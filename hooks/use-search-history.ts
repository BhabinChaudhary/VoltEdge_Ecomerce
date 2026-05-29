"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "voltedge-search-history";
const MAX_HISTORY = 12;

function readHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string").slice(0, MAX_HISTORY)
      : [];
  } catch {
    return [];
  }
}

export function useSearchHistory() {
  const [recent, setRecent] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRecent(readHistory());
    setHydrated(true);
  }, []);

  const persist = useCallback((items: string[]) => {
    setRecent(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* quota / private mode */
    }
  }, []);

  const addSearch = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;
      const next = [
        trimmed,
        ...readHistory().filter((q) => q.toLowerCase() !== trimmed.toLowerCase()),
      ].slice(0, MAX_HISTORY);
      persist(next);
    },
    [persist]
  );

  const removeSearch = useCallback(
    (query: string) => {
      persist(recent.filter((q) => q !== query));
    },
    [recent, persist]
  );

  const clearHistory = useCallback(() => {
    persist([]);
  }, [persist]);

  return {
    recent,
    hydrated,
    addSearch,
    removeSearch,
    clearHistory,
  };
}
