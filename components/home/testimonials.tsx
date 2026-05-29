"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { StarRating } from "@/components/product/star-rating";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Interior Designer",
    initials: "SM",
    rating: 5,
    quote:
      "VoltEdge transformed my clients' kitchens. The build quality rivals anything from Samsung or Bosch, with a design language that feels truly next-generation.",
  },
  {
    name: "James Okonkwo",
    role: "Tech Enthusiast",
    initials: "JO",
    rating: 5,
    quote:
      "The Quantum OLED is breathtaking. Setup was seamless, and the AI upscaling makes every source look phenomenal. Best purchase of the year.",
  },
  {
    name: "Elena Vasquez",
    role: "Homeowner",
    initials: "EV",
    rating: 5,
    quote:
      "From browsing to delivery, the experience felt premium. White-glove installation and the appliances integrate beautifully with our smart home.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        <SectionHeading
          eyebrow="Customer Stories"
          title="Trusted by discerning homeowners"
          align="center"
          className="mb-14 mx-auto"
          id="testimonials-heading"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card flex flex-col rounded-2xl p-8"
            >
              <StarRating rating={t.rating} showValue={false} />
              <p className="mt-6 flex-1 text-muted-foreground leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <cite className="not-italic font-semibold">{t.name}</cite>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
