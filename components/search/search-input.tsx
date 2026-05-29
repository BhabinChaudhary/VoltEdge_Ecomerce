"use client";

import { forwardRef } from "react";
import { Search, X } from "lucide-react";
import { VoiceSearchButton } from "@/components/search/voice-search-button";
import { cn } from "@/lib/utils";

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  showVoice?: boolean;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  function SearchInput(
    { className, value, onClear, showVoice = true, ...props },
    ref
  ) {
    const hasValue = String(value ?? "").length > 0;

    return (
      <div
        className={cn(
          "flex items-center gap-2 rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_6%,transparent)] transition-[border-color,box-shadow] focus-within:border-primary/50 focus-within:shadow-[0_0_32px_color-mix(in_oklab,var(--primary)_18%,transparent)]",
          className
        )}
      >
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
        <input
          ref={ref}
          type="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-lg"
          {...props}
        />
        {showVoice && <VoiceSearchButton />}
        {hasValue && onClear && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);
