"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { cn } from "@/lib/utils";

interface WishlistButtonProps {
  productId: string;
  className?: string;
}

export function WishlistButton({ productId, className }: WishlistButtonProps) {
  const has = useWishlistStore((s) => s.has(productId));
  const toggle = useWishlistStore((s) => s.toggle);

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(
        "rounded-full bg-background/80 backdrop-blur-sm",
        has && "text-rose-500",
        className
      )}
      onClick={() => toggle(productId)}
      aria-label={has ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={has}
    >
      <Heart className={cn("h-5 w-5", has && "fill-current")} />
    </Button>
  );
}
