"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { categories } from "@/lib/data/products";
import { SectionHeading } from "@/components/shared/section-heading";
import { ArrowUpRight } from "lucide-react";

export function CategoryCards() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="categories-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Browse by Room"
          title="Shop by category"
          description="Find the perfect appliance for every space in your home."
          align="center"
          className="mb-14"
          id="categories-heading"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/products?category=${cat.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{cat.name}</h3>
                      <p className="mt-1 text-sm text-white/70">
                        {cat.description}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-primary">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
