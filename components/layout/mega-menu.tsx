"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { categories } from "@/lib/data/products";
import { ArrowRight } from "lucide-react";

interface MegaMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MegaMenu({ open, onClose }: MegaMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 right-0 top-full z-40 border-b border-border/50 bg-background/95 backdrop-blur-xl"
          onMouseLeave={onClose}
          role="navigation"
          aria-label="Product categories"
        >
          <div className="container mx-auto grid gap-8 px-4 py-8 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  onClick={onClose}
                  className="group flex gap-4 rounded-xl p-3 transition-colors hover:bg-muted/50"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={cat.image}
                      alt=""
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <p className="font-medium group-hover:text-primary">
                      {cat.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="glass-card flex flex-col justify-between rounded-2xl p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  New Arrival
                </p>
                <h3 className="mt-2 text-xl font-semibold">
                  Quantum OLED Collection
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Experience 8K vision with AI-powered picture perfection.
                </p>
              </div>
              <Link
                href="/products/voltedge-quantum-oled-77"
                onClick={onClose}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                Explore now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
