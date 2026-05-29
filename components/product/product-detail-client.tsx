"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Truck, Shield } from "lucide-react";
import type { Product } from "@/types/product";
import { ProductGallery } from "@/components/product/product-gallery";
import { StarRating } from "@/components/product/star-rating";
import { WishlistButton } from "@/components/product/wishlist-button";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCartStore } from "@/lib/store/cart-store";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const discount =
    product.originalPrice &&
    Math.round((1 - product.price / product.originalPrice) * 100);

  return (
    <div className="container mx-auto px-4 py-10 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/products" className="hover:text-foreground">
              Products
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-foreground font-medium truncate">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{product.brand}</Badge>
            {discount && <Badge variant="sale">Save {discount}%</Badge>}
            {product.energyRating && (
              <Badge variant="success">Energy {product.energyRating}</Badge>
            )}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {product.name}
          </h1>

          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="md"
          />

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-semibold">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-primary" />
              Free delivery over $999
            </span>
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              5-year warranty
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-12 text-center font-medium" aria-live="polite">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="premium"
              size="lg"
              className="flex-1 sm:flex-none"
              disabled={!product.inStock}
              onClick={() => addItem(product.id, quantity)}
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <WishlistButton productId={product.id} className="h-12 w-12" />
          </div>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="specs">
              <AccordionTrigger>Specifications</AccordionTrigger>
              <AccordionContent>
                <dl className="space-y-2">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between border-b border-border/50 py-2 text-sm"
                    >
                      <dt className="text-muted-foreground">{spec.label}</dt>
                      <dd className="font-medium">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            {product.reviews.length > 0 && (
              <AccordionItem value="reviews">
                <AccordionTrigger>
                  Reviews ({product.reviewCount})
                </AccordionTrigger>
                <AccordionContent>
                  {product.reviews.map((review) => (
                    <article key={review.id} className="mb-6 last:mb-0">
                      <StarRating rating={review.rating} showValue={false} size="sm" />
                      <h4 className="mt-2 font-medium">{review.title}</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {review.body}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {review.author} · {review.date}
                      </p>
                    </article>
                  ))}
                </AccordionContent>
              </AccordionItem>
            )}
          </Accordion>
        </motion.div>
      </div>

      {related.length > 0 && (
        <section className="mt-24" aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-8 text-2xl font-semibold">
            You may also like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
