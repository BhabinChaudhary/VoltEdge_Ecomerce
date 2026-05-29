-- Seed categories and products (matches lib/data/products.ts)
-- Run after 001_initial_schema.sql

INSERT INTO public.categories (slug, name, description, image_url, sort_order) VALUES
  ('refrigerators', 'Refrigeration', 'Smart cooling for modern kitchens', 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=600&q=80', 1),
  ('tvs', 'Entertainment', 'Cinematic displays & sound', 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80', 2),
  ('laundry', 'Laundry', 'Effortless fabric care', 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=600&q=80', 3),
  ('kitchen', 'Kitchen', 'Precision cooking appliances', 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80', 4),
  ('vacuums', 'Floor Care', 'Powerful cordless cleaning', 'https://images.unsplash.com/photo-1558317374-0bcbf4c8b0e8?auto=format&fit=crop&w=600&q=80', 5),
  ('climate', 'Climate', 'Pure air, perfect comfort', 'https://images.unsplash.com/photo-1631545806609-8fbf42a51c2f?auto=format&fit=crop&w=600&q=80', 6),
  ('audio', 'Audio & Smart Home', 'Sound and connected living', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80', 7)
ON CONFLICT (slug) DO NOTHING;

-- Products inserted via seed script: npm run db:seed (see scripts/seed-products.ts)
