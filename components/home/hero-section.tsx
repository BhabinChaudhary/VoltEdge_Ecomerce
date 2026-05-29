"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] overflow-hidden gradient-mesh"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1920&q=80"
          alt=""
          fill
          priority
          className="object-cover opacity-20 dark:opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
      </div>

      <div className="container mx-auto flex min-h-[90vh] flex-col justify-center px-4 py-24 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Spring Collection 2026
            </p>
            <h1
              id="hero-heading"
              className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl"
            >
              Power your home with{" "}
              <span className="text-gradient">intelligent design</span>
            </h1>
            <p className="max-w-lg text-lg text-muted-foreground leading-relaxed">
              Discover premium appliances that blend cinematic aesthetics with
              cutting-edge performance. Engineered for those who demand more.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="premium" size="lg" asChild>
                <Link href="/products">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Film
              </Button>
            </div>
            <dl className="flex gap-10 pt-4">
              {[
                { label: "Products", value: "500+" },
                { label: "Happy Customers", value: "120K" },
                { label: "Warranty", value: "5 Year" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="glass-card relative aspect-square overflow-hidden rounded-3xl p-8">
              <Image
                src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80"
                alt="Premium OLED television in modern living room"
                fill
                className="object-cover rounded-2xl"
                sizes="(max-width: 1024px) 50vw, 40vw"
                priority
              />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 glass-card rounded-2xl p-4 shadow-xl"
              >
                <p className="text-xs text-muted-foreground">Featured</p>
                <p className="font-semibold">Quantum OLED 77&quot;</p>
                <p className="text-sm text-primary">From $3,499</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
