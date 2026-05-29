"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterCta() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="newsletter-heading">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-background p-10 lg:p-16"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2
              id="newsletter-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Stay ahead of innovation
            </h2>
            <p className="mt-4 text-muted-foreground">
              Get early access to new launches, exclusive offers, and expert
              appliance guides delivered to your inbox.
            </p>
            <form
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
              onSubmit={(e) => e.preventDefault()}
            >
              <Input
                type="email"
                placeholder="you@email.com"
                className="rounded-full sm:max-w-xs bg-background/80"
                aria-label="Email for newsletter"
              />
              <Button type="submit" variant="premium" className="shrink-0">
                Subscribe
              </Button>
            </form>
            <p className="mt-4 text-xs text-muted-foreground">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
