"use client";

import { Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchHistoryPanelProps {
  recent: string[];
  onSelect: (query: string) => void;
  onRemove: (query: string) => void;
  onClear: () => void;
  className?: string;
}

export function SearchHistoryPanel({
  recent,
  onSelect,
  onRemove,
  onClear,
  className,
}: SearchHistoryPanelProps) {
  if (recent.length === 0) return null;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          Recent searches
        </div>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Clear all
        </button>
      </div>
      <ul className="space-y-0.5">
        {recent.map((term) => (
          <li key={term}>
            <div className="group flex items-center gap-1 rounded-xl hover:bg-muted/50">
              <button
                type="button"
                onClick={() => onSelect(term)}
                className="flex flex-1 items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors"
              >
                <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="truncate">{term}</span>
              </button>
              <button
                type="button"
                onClick={() => onRemove(term)}
                className="mr-2 rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100"
                aria-label={`Remove ${term} from history`}
              >
                <X className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
