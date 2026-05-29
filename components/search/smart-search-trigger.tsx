"use client";

import { Search } from "lucide-react";
import { useSmartSearchModal } from "@/components/search/smart-search-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SmartSearchTriggerProps {
  variant?: "icon" | "bar";
  className?: string;
}

export function SmartSearchTrigger({
  variant = "icon",
  className,
}: SmartSearchTriggerProps) {
  const { openSearch } = useSmartSearchModal();

  if (variant === "bar") {
    return (
      <button
        type="button"
        onClick={openSearch}
        className={cn(
          "flex flex-1 max-w-md items-center gap-3 rounded-full border border-border/50 bg-muted/40 px-4 py-2 text-sm text-muted-foreground transition-all hover:border-primary/30 hover:bg-muted/60 hover:shadow-[0_0_24px_color-mix(in_oklab,var(--primary)_12%,transparent)]",
          className
        )}
        aria-label="Open search"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="flex-1 text-left">Search appliances…</span>
        <kbd className="hidden rounded-md border border-border/60 bg-background/80 px-1.5 py-0.5 font-mono text-[10px] lg:inline">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={openSearch}
      aria-label="Open search"
      className={className}
    >
      <Search className="h-5 w-5" />
    </Button>
  );
}
