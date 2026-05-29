import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Globe, Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VoltEdge — premium electrical appliances engineered for modern living.",
};

const values = [
  {
    icon: Award,
    title: "Uncompromising Quality",
    description:
      "Every product meets rigorous engineering standards, backed by industry-leading warranties.",
  },
  {
    icon: Globe,
    title: "Sustainable Innovation",
    description:
      "Energy-efficient designs that reduce environmental impact without sacrificing performance.",
  },
  {
    icon: Users,
    title: "Customer Obsessed",
    description:
      "White-glove service from discovery to installation, with 24/7 expert support.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden gradient-mesh py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <SectionHeading
            eyebrow="Our Story"
            title="Redefining the modern home"
            description="VoltEdge was founded on a simple belief: premium appliances should be as beautiful as they are intelligent. We partner with world-class manufacturers to curate a collection that rivals Samsung, Sony, and Apple in design — with a shopping experience to match."
            className="max-w-3xl"
          />
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1200&q=80"
              alt="Modern showroom displaying premium appliances"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Engineered for excellence</h2>
            <p className="text-muted-foreground leading-relaxed">
              Since 2018, VoltEdge has served over 120,000 customers across North
              America. Our curated catalog spans entertainment, kitchen, laundry,
              climate, and smart home — each piece selected for its design pedigree
              and long-term reliability.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We believe technology should disappear into your lifestyle. Clean
              lines, intuitive controls, and seamless smart home integration define
              every product we offer.
            </p>
            <Button variant="premium" asChild>
              <Link href="/products">
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20" aria-labelledby="values-heading">
        <div className="container mx-auto px-4">
          <h2 id="values-heading" className="sr-only">
            Our values
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <article key={title} className="glass-card rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
