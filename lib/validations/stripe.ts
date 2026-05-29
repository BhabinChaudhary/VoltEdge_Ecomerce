import { z } from "zod";
import { shippingAddressSchema } from "@/lib/validations/orders";

export const checkoutCartItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

export const createCheckoutSessionSchema = z.object({
  shippingAddress: shippingAddressSchema,
  email: z.string().email(),
  items: z.array(checkoutCartItemSchema).min(1).max(50).optional(),
  notes: z.string().max(500).optional(),
});

export type CreateCheckoutSessionInput = z.infer<
  typeof createCheckoutSessionSchema
>;
