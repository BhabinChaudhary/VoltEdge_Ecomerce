"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { getFeaturedProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ProductShowcase() {
  const featured = getFeaturedProducts().slice(0, 3);

  return (
    <section className="py-20 lg:py-28" aria-labelledby="showcase-heading">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Curated Selection"
            title="Engineered for excellence"
            description="Hand-picked flagship appliances that define the VoltEdge experience."
            id="showcase-heading"
          />
          <Button variant="outline" asChild>
            <Link href="/products">
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <Link
              href={`/products/${featured[0]?.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-3xl"
            >
              <Image
                src={featured[0]?.images[0] ?? ""}
                alt={featured[0]?.name ?? "Featured product"}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-sm font-medium text-white/70">
                  {featured[0]?.brand}
                </p>
                <h3 className="mt-1 text-2xl font-semibold sm:text-3xl">
                  {featured[0]?.name}
                </h3>
                <p className="mt-2 text-xl font-semibold text-primary-foreground">
                  {featured[0] && formatPrice(featured[0].price)}
                </p>
              </div>
            </Link>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {featured.slice(1).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group flex gap-4 overflow-hidden rounded-2xl glass-card p-4 transition-shadow hover:shadow-lg"
                >
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                    <h3 className="font-semibold line-clamp-2">{product.name}</h3>
                    <p className="mt-1 font-semibold text-primary">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
