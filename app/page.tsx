import { HeroSection } from "@/components/home/hero-section";
import { TrustBadges } from "@/components/home/trust-badges";
import { ProductShowcase } from "@/components/home/product-showcase";
import { TrendingSlider } from "@/components/home/trending-slider";
import { CategoryCards } from "@/components/home/category-cards";
import { Testimonials } from "@/components/home/testimonials";
import { NewsletterCta } from "@/components/home/newsletter-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ProductShowcase />
      <TrendingSlider />
      <CategoryCards />
      <Testimonials />
      <NewsletterCta />
    </>
  );
}
