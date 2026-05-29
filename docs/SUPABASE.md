# VoltEdge Supabase Backend

## Setup

1. Create a [Supabase](https://supabase.com) project.
2. Copy `.env.example` → `.env.local` and fill in keys.
3. Run migrations in the SQL Editor (in order):
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_catalog.sql`
4. Seed products: `npm run db:seed`
5. Enable **Google** under Authentication → Providers and add redirect URL:
   - `http://localhost:3000/api/auth/callback`
6. Promote an admin user in SQL:

```sql
UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
```

## Architecture

```
lib/
  supabase/     # Browser, server, admin, middleware clients
  auth/         # Session helpers, API guards
  services/     # Domain logic (cart, orders, admin, …)
  validations/  # Zod schemas
  api/          # Response helpers, rate-limit stub
app/api/        # REST routes (cart, orders, admin, …)
middleware.ts   # Session refresh + route protection
```

## API Routes

| Route | Methods | Auth |
|-------|---------|------|
| `/api/cart` | GET, PUT, PATCH | User |
| `/api/wishlist` | GET, PUT, POST | User |
| `/api/orders` | GET, POST | User |
| `/api/reviews` | GET, POST | POST: User |
| `/api/profile` | GET, PATCH | User |
| `/api/admin/analytics` | GET | Admin |
| `/api/admin/orders` | GET, PATCH | Admin |
| `/api/admin/products` | GET, POST, PATCH | Admin |
| `/api/admin/customers` | GET | Admin |

## Protected routes

- `/dashboard` — signed-in customers
- `/admin/*` — `profiles.role = 'admin'`

## Local development

Without Supabase env vars, the storefront uses static `lib/data/products.ts` and local Zustand cart/wishlist.
