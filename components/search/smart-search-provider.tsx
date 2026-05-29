"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SmartSearchModal } from "@/components/search/smart-search-modal";
import { useSearchKeyboard } from "@/hooks/use-search-keyboard";

interface SmartSearchContextValue {
  open: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
}

const SmartSearchContext = createContext<SmartSearchContextValue | null>(null);

export function useSmartSearchModal() {
  const ctx = useContext(SmartSearchContext);
  if (!ctx) {
    throw new Error("useSmartSearchModal must be used within SmartSearchProvider");
  }
  return ctx;
}

interface SmartSearchProviderProps {
  children: ReactNode;
}

export function SmartSearchProvider({ children }: SmartSearchProviderProps) {
  const [open, setOpen] = useState(false);

  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);
  const toggleSearch = useCallback(() => setOpen((v) => !v), []);

  const value = useMemo(
    () => ({ open, openSearch, closeSearch, toggleSearch }),
    [open, openSearch, closeSearch, toggleSearch]
  );

  useSearchKeyboard({
    open,
    onOpen: openSearch,
    onClose: closeSearch,
    itemCount: 0,
    selectedIndex: 0,
    onSelectIndex: () => {},
    onConfirm: () => {},
  });

  return (
    <SmartSearchContext.Provider value={value}>
      {children}
      <SmartSearchModal open={open} onClose={closeSearch} />
    </SmartSearchContext.Provider>
  );
}
