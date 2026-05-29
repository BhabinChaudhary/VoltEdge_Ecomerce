"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MegaMenu } from "@/components/layout/mega-menu";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { SmartSearchTrigger } from "@/components/search";
import { UserMenu } from "@/components/layout/user-menu";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop", mega: true },
  { href: "/products?featured=true", label: "Featured" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <motion.nav
        initial={false}
        animate={{
          backgroundColor: scrolled
            ? "color-mix(in oklab, var(--background) 85%, transparent)"
            : "transparent",
        }}
        className={cn(
          "border-b transition-[border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-border/50 backdrop-blur-xl"
            : "border-transparent"
        )}
        aria-label="Main navigation"
      >
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4 lg:h-[72px]">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.mega ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/60"
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        megaOpen && "rotate-180"
                      )}
                    />
                  </button>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted/60"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <SmartSearchTrigger variant="bar" className="mx-2 hidden lg:flex" />

          <div className="flex items-center gap-1">
            <SmartSearchTrigger className="md:hidden" />
            <ThemeToggle />
            <UserMenu />
            <Link href="/products?wishlist=true" aria-label={`Wishlist, ${wishlistCount} items`}>
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {wishlistCount}
                  </span>
                )}
              </Button>
            </Link>
            <Link href="/cart" aria-label={`Cart, ${itemCount} items`}>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <MegaMenu open={megaOpen} onClose={() => setMegaOpen(false)} />

        {mobileOpen && (
          <div className="border-t border-border/50 bg-background px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              <SmartSearchTrigger
                variant="bar"
                className="mb-2 flex w-full max-w-none md:hidden"
              />
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium hover:bg-muted"
              >
                My Account
              </Link>
            </nav>
          </div>
        )}
      </motion.nav>
    </header>
  );
}
