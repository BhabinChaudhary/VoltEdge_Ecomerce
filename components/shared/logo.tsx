import Link from "next/link";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2 font-semibold tracking-tight",
        className
      )}
      aria-label="VoltEdge Home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
        <Zap className="h-5 w-5 text-primary-foreground" aria-hidden />
      </span>
      <span className="text-lg">
        Volt<span className="text-primary">Edge</span>
      </span>
    </Link>
  );
}
