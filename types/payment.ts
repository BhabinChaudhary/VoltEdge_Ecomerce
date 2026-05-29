import type { OrderTotals, CheckoutLineItem } from "@/lib/payments/totals";
import type { shippingAddressSchema } from "@/lib/validations/orders";
import type { z } from "zod";

export type ShippingAddress = z.infer<typeof shippingAddressSchema>;

export interface CheckoutSessionResult {
  sessionId: string;
  url: string;
  orderId?: string;
  orderNumber?: string;
  totals: OrderTotals;
}

export interface OrderConfirmation {
  orderNumber: string;
  orderId?: string;
  email: string;
  status: string;
  paymentStatus: string;
  totals: OrderTotals;
  shippingAddress: ShippingAddress | Record<string, unknown>;
  createdAt: string;
  stripeSessionId?: string;
  invoiceUrl?: string;
}

export type { CheckoutLineItem, OrderTotals };
