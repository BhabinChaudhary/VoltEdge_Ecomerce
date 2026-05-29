import { getProductById, products } from "@/lib/data/products";
import { createClient } from "@/lib/supabase/server";
import { getCartWithItems } from "@/lib/services/cart.service";
import type { CheckoutLineItem } from "@/lib/payments/totals";
import { resolveProductUuid } from "@/lib/services/products.service";

export async function resolveCheckoutLines(
  userId: string | null,
  guestItems?: { productId: string; quantity: number }[]
): Promise<CheckoutLineItem[]> {
  const supabase = await createClient();

  if (userId && supabase) {
    const { items } = await getCartWithItems(supabase, userId);
    type CartRow = {
      quantity: number;
      products: {
        legacy_id: string | null;
        id: string;
        slug: string;
        name: string;
        price: number;
        images: string[];
      } | null;
    };

    const lines: CheckoutLineItem[] = [];
    for (const row of items as CartRow[]) {
      const p = row.products;
      if (!p) continue;
      lines.push({
        productId: p.legacy_id ?? p.id,
        name: p.name,
        slug: p.slug,
        image: Array.isArray(p.images) ? p.images[0] : undefined,
        unitPrice: Number(p.price),
        quantity: row.quantity,
      });
    }
    if (lines.length > 0) return lines;
  }

  const itemList = guestItems ?? [];
  const lines: CheckoutLineItem[] = [];

  for (const item of itemList) {
    let product = getProductById(item.productId);

    if (!product && supabase) {
      const uuid = await resolveProductUuid(item.productId);
      if (uuid) {
        const { data } = await supabase
          .from("products")
          .select("legacy_id, slug, name, price, images")
          .eq("id", uuid)
          .maybeSingle();
        if (data) {
          product = {
            id: data.legacy_id ?? uuid,
            slug: data.slug,
            name: data.name,
            price: Number(data.price),
            images: Array.isArray(data.images) ? data.images : [],
          } as ReturnType<typeof getProductById>;
        }
      }
    }

    if (!product || !product.inStock) {
      if (product) throw new Error(`${product.name} is out of stock`);
      continue;
    }

    lines.push({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      unitPrice: product.price,
      quantity: item.quantity,
    });
  }

  if (lines.length === 0 && itemList.length === 0) {
    throw new Error("Cart is empty");
  }

  return lines;
}

export function validateGuestItemsAgainstCatalog(
  items: { productId: string; quantity: number }[]
): CheckoutLineItem[] {
  const lines: CheckoutLineItem[] = [];
  for (const item of items) {
    const product = products.find(
      (p) => p.id === item.productId || p.slug === item.productId
    );
    if (!product) throw new Error(`Invalid product: ${item.productId}`);
    if (!product.inStock) throw new Error(`${product.name} is out of stock`);
    lines.push({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      unitPrice: product.price,
      quantity: item.quantity,
    });
  }
  return lines;
}
