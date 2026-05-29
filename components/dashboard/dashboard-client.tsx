"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Package,
  Heart,
  Settings,
  CreditCard,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { getProductById } from "@/lib/data/products";
import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatPrice } from "@/lib/utils";
import { apiFetch } from "@/lib/api/client-fetch";
import { env } from "@/lib/env";

interface OrderRow {
  id: string;
  order_number: string;
  status: string;
  total: number;
  created_at: string;
  order_items?: {
    quantity: number;
    product_snapshot: { name?: string };
  }[];
}

const navItems = [
  { icon: Package, label: "Orders", href: "#orders", active: true },
  { icon: Heart, label: "Wishlist", href: "/products?wishlist=true" },
  { icon: MapPin, label: "Addresses", href: "#" },
  { icon: CreditCard, label: "Payment", href: "#" },
  { icon: Settings, label: "Settings", href: "#" },
];

export function DashboardClient() {
  const { profile, user } = useAuth();
  const { itemCount, subtotalFormatted } = useCart();
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const wishlistProducts = wishlistIds
    .map((id) => getProductById(id))
    .filter(Boolean);

  const [orders, setOrders] = useState<OrderRow[]>([]);

  useEffect(() => {
    if (!env.isSupabaseConfigured || !user) return;
    apiFetch<{ orders: OrderRow[] }>("/api/orders").then((res) => {
      if (res.success) setOrders(res.data.orders);
    });
  }, [user]);

  const displayName =
    profile?.full_name?.trim() ||
    profile?.email?.split("@")[0] ||
    "Guest";
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="container mx-auto px-4 py-10 lg:py-16">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-primary/10 text-primary text-lg">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-semibold">Welcome back, {displayName}</h1>
            <p className="text-muted-foreground">
              {profile?.email ?? "Sign in to sync your account"}
            </p>
          </div>
        </div>
        <Button variant="outline" asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Active Cart", value: `${itemCount} items`, sub: subtotalFormatted },
          { label: "Wishlist", value: `${wishlistIds.length} saved`, sub: "View all" },
          {
            label: "Orders",
            value: `${orders.length} total`,
            sub: "Lifetime",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p className="text-sm text-primary">{stat.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Account navigation" className="space-y-1">
          {navItems.map(({ icon: Icon, label, href, active }) => (
            <Link
              key={label}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="space-y-8">
          <section id="orders" aria-labelledby="orders-heading">
            <Card>
              <CardHeader>
                <CardTitle id="orders-heading">Recent Orders</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {orders.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    {user
                      ? "No orders yet. Start shopping to see history here."
                      : "Sign in to view order history."}
                  </p>
                ) : (
                  orders.map((order) => {
                    const items =
                      order.order_items
                        ?.map((i) => i.product_snapshot?.name)
                        .filter(Boolean)
                        .join(", ") ?? "Items";
                    return (
                      <div
                        key={order.id}
                        className="flex items-center justify-between rounded-xl border border-border/50 p-4"
                      >
                        <div>
                          <p className="font-medium">{order.order_number}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.created_at).toLocaleDateString()} ·{" "}
                            {items}
                          </p>
                          <span className="mt-1 inline-block text-xs font-medium capitalize text-emerald-600 dark:text-emerald-400">
                            {order.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="font-semibold">
                            {formatPrice(Number(order.total))}
                          </p>
                          <ChevronRight
                            className="h-4 w-4 text-muted-foreground"
                            aria-hidden
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </CardContent>
            </Card>
          </section>

          {wishlistProducts.length > 0 && (
            <section aria-labelledby="wishlist-heading">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle id="wishlist-heading">Saved Items</CardTitle>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/products?wishlist=true">View all</Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {wishlistProducts.slice(0, 3).map((product) => {
                      if (!product) return null;
                      return (
                        <li key={product.id}>
                          <Link
                            href={`/products/${product.slug}`}
                            className="group flex items-center gap-4"
                          >
                            <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                              <Image
                                src={product.images[0]}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="64px"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-medium group-hover:text-primary">
                                {product.name}
                              </p>
                              <p className="text-sm text-primary">
                                {formatPrice(product.price)}
                              </p>
                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
