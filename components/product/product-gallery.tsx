"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageZoom } from "@/components/product/image-zoom";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4" role="region" aria-label="Product gallery">
      <ImageZoom src={images[active]} alt={`${name} - image ${active + 1}`} />
      <div className="flex gap-3 overflow-x-auto pb-1" role="list">
        {images.map((img, i) => (
          <button
            key={img}
            type="button"
            role="listitem"
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
              active === i
                ? "border-primary ring-2 ring-primary/20"
                : "border-transparent opacity-70 hover:opacity-100"
            )}
            aria-label={`View image ${i + 1}`}
            aria-current={active === i}
          >
            <Image src={img} alt="" fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  );
}
