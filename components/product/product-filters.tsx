"use client";

import type { FilterState, ProductCategory } from "@/types/product";
import { brands, categories, priceRange } from "@/lib/data/products";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice } from "@/lib/utils";
import { Star } from "lucide-react";

interface ProductFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  const toggleCategory = (cat: ProductCategory) => {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: next });
  };

  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: next });
  };

  return (
    <aside className="space-y-8" aria-label="Product filters">
      <div>
        <Label className="mb-3 block">Sort by</Label>
        <Select
          value={filters.sort}
          onValueChange={(sort) =>
            onChange({ ...filters, sort: sort as FilterState["sort"] })
          }
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Separator />

      <div>
        <h3 className="mb-4 text-sm font-semibold">Category</h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.slug} className="flex items-center gap-2">
              <Checkbox
                id={`cat-${cat.slug}`}
                checked={filters.categories.includes(cat.slug)}
                onCheckedChange={() => toggleCategory(cat.slug)}
              />
              <Label htmlFor={`cat-${cat.slug}`} className="font-normal cursor-pointer">
                {cat.name}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-4 text-sm font-semibold">Brand</h3>
        <div className="space-y-3 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center gap-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={() => toggleBrand(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="font-normal cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-4 text-sm font-semibold">Price Range</h3>
        <Slider
          min={priceRange.min}
          max={priceRange.max}
          step={50}
          value={[filters.priceMin, filters.priceMax]}
          onValueChange={([priceMin, priceMax]) =>
            onChange({ ...filters, priceMin, priceMax })
          }
        />
        <div className="mt-3 flex justify-between text-sm text-muted-foreground">
          <span>{formatPrice(filters.priceMin)}</span>
          <span>{formatPrice(filters.priceMax)}</span>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="mb-4 text-sm font-semibold">Minimum Rating</h3>
        <div className="space-y-2">
          {[4, 3, 0].map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => onChange({ ...filters, minRating: rating })}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                filters.minRating === rating ? "bg-primary/10 text-primary" : "hover:bg-muted"
              }`}
            >
              {rating > 0 ? (
                <>
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {rating}+ stars
                </>
              ) : (
                "All ratings"
              )}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex items-center gap-2">
        <Checkbox
          id="in-stock"
          checked={filters.inStockOnly}
          onCheckedChange={(checked) =>
            onChange({ ...filters, inStockOnly: checked === true })
          }
        />
        <Label htmlFor="in-stock" className="font-normal cursor-pointer">
          In stock only
        </Label>
      </div>
    </aside>
  );
}
