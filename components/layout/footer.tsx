import Link from "next/link";
import { Logo } from "@/components/shared/logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Share2, Rss, Globe, Video, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  shop: [
    { href: "/products", label: "All Products" },
    { href: "/products?category=tvs", label: "TVs & Audio" },
    { href: "/products?category=refrigerators", label: "Refrigeration" },
    { href: "/products?category=kitchen", label: "Kitchen" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/dashboard", label: "My Account" },
    { href: "#", label: "Shipping & Returns" },
    { href: "#", label: "Warranty" },
  ],
  company: [
    { href: "/about", label: "About VoltEdge" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Press" },
    { href: "#", label: "Sustainability" },
  ],
};

const social = [
  { href: "#", icon: Share2, label: "Social" },
  { href: "#", icon: Rss, label: "Feed" },
  { href: "#", icon: Globe, label: "Website" },
  { href: "#", icon: Video, label: "Video" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card/30" role="contentinfo">
      <div className="container mx-auto px-4 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="space-y-6">
            <Logo />
            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
              Premium electrical appliances engineered for the modern home.
              Futuristic design meets uncompromising performance.
            </p>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                1200 Innovation Drive, San Francisco, CA
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                1-800-VOLT-EDGE
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                hello@voltedge.com
              </p>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="mb-4 text-sm font-semibold capitalize">{title}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-border/50 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <form className="flex w-full max-w-md gap-2" aria-label="Newsletter signup">
            <Input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="rounded-full"
            />
            <Button type="submit" className="shrink-0">
              Subscribe
            </Button>
          </form>
          <div className="flex items-center gap-4">
            {social.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} VoltEdge. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-foreground">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
