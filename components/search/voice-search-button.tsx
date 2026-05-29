"use client";

import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface VoiceSearchButtonProps {
  className?: string;
}

/** Voice search UI placeholder — ready for Web Speech API integration */
export function VoiceSearchButton({ className }: VoiceSearchButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn(
        "relative shrink-0 text-muted-foreground hover:text-primary",
        className
      )}
      aria-label="Voice search (coming soon)"
      title="Voice search — coming soon"
      onClick={() => {
        /* Placeholder for navigator.mediaDevices / SpeechRecognition */
      }}
    >
      <Mic className="h-4 w-4" />
      <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
    </Button>
  );
}
