"use client";

import { useCallback, useEffect } from "react";

interface UseSearchKeyboardOptions {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  itemCount: number;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onConfirm: () => void;
}

export function useSearchKeyboard({
  open,
  onOpen,
  onClose,
  itemCount,
  selectedIndex,
  onSelectIndex,
  onConfirm,
}: UseSearchKeyboardOptions) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) onClose();
        else onOpen();
        return;
      }

      if (!open) return;

      switch (e.key) {
        case "Escape":
          e.preventDefault();
          onClose();
          break;
        case "ArrowDown":
          e.preventDefault();
          if (itemCount > 0) {
            onSelectIndex((selectedIndex + 1) % itemCount);
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          if (itemCount > 0) {
            onSelectIndex((selectedIndex - 1 + itemCount) % itemCount);
          }
          break;
        case "Enter":
          e.preventDefault();
          onConfirm();
          break;
        default:
          break;
      }
    },
    [open, onOpen, onClose, itemCount, selectedIndex, onSelectIndex, onConfirm]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
}
