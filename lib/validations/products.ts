import { z } from "zod";

export const adminProductSchema = z.object({
  slug: z.string().min(1).max(120),
  category_id: z.string().uuid(),
  name: z.string().min(1).max(200),
  brand: z.string().min(1).max(80),
  price: z.number().min(0),
  original_price: z.number().min(0).nullable().optional(),
  description: z.string().max(5000).optional(),
  short_description: z.string().max(500).optional(),
  images: z.array(z.string().url()).optional(),
  stock_quantity: z.number().int().min(0).optional(),
  in_stock: z.boolean().optional(),
  featured: z.boolean().optional(),
  trending: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  specs: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .optional(),
  energy_rating: z.string().max(10).nullable().optional(),
});
