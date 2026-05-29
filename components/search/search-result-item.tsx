"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductImage } from "@/components/shared/product-image";
import { Badge } from "@/components/ui/badge";
import type { SearchResult } from "@/types/search";
import { formatPrice, cn } from "@/lib/utils";

interface SearchResultItemProps {
  result: SearchResult;
  index: number;
  selected: boolean;
  onSelect: () => void;
  id?: string;
}

export function SearchResultItem({
  result,
  index,
  selected,
  onSelect,
  id,
}: SearchResultItemProps) {
  const { product } = result;

  return (
    <Link
      id={id}
      href={`/products/${product.slug}`}
      onClick={onSelect}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150",
        selected
          ? "bg-primary/15 ring-1 ring-primary/30"
          : "hover:bg-muted/60"
      )}
      role="option"
      aria-selected={selected}
      data-search-index={index}
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
        <ProductImage
          src={product.images[0]}
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{product.name}</p>
        <p className="truncate text-xs text-muted-foreground">
          {product.brand} · {product.shortDescription}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
        {product.trending && (
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            Trending
          </Badge>
        )}
      </div>
      <ArrowUpRight
        className={cn(
          "h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity",
          selected && "opacity-100 text-primary",
          "group-hover:opacity-100"
        )}
      />
    </Link>
  );
}
