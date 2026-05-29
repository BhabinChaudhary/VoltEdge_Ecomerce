"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";
import { ProductImage } from "@/components/shared/product-image";
import { StarRating } from "@/components/product/star-rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { formatPrice, cn } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
  className?: string;
  index?: number;
}

export function ProductCard({ product, className, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const discount =
    product.originalPrice &&
    Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={cn("group relative", className)}
    >
      <div className="glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Link href={`/products/${product.slug}`} className="block h-full">
            <ProductImage
              src={product.images[0]}
              alt={product.name}
              className="h-full w-full transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {discount && <Badge variant="sale">-{discount}%</Badge>}
            {!product.inStock && (
              <Badge variant="secondary">Out of stock</Badge>
            )}
          </div>
          <div className="absolute right-3 top-3">
            <WishlistButton productId={product.id} />
          </div>
        </div>

        <div className="space-y-3 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="line-clamp-2 text-base font-semibold leading-snug transition-colors hover:text-primary">
              {product.name}
            </h3>
          </Link>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          <div className="flex items-end justify-between gap-2 pt-1">
            <div>
              <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
              {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
            </div>
            <Button
              size="icon"
              variant="secondary"
              className="shrink-0"
              onClick={() => addItem(product.id)}
              disabled={!product.inStock}
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
