export interface CheckoutLineItem {
  productId: string;
  name: string;
  slug: string;
  image?: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderTotals {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  lineItems: CheckoutLineItem[];
}

const TAX_RATE = 0.08;
const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING = 49;

export function calculateOrderTotals(
  lines: CheckoutLineItem[]
): OrderTotals {
  const subtotal = lines.reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0
  );
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const total = Math.round((subtotal + shipping + tax) * 100) / 100;

  return { subtotal, shipping, tax, total, lineItems: lines };
}

export function toStripeAmount(dollars: number): number {
  return Math.round(dollars * 100);
}
