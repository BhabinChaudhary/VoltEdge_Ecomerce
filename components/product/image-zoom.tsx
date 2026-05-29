"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageZoomProps {
  src: string;
  alt: string;
}

export function ImageZoom({ src, alt }: ImageZoomProps) {
  const [zooming, setZooming] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPosition({ x, y });
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-square overflow-hidden rounded-2xl bg-muted/30 cursor-zoom-in"
      onMouseEnter={() => setZooming(true)}
      onMouseLeave={() => setZooming(false)}
      onMouseMove={handleMove}
      role="img"
      aria-label={`${alt} - hover to zoom`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={cn(
          "object-cover transition-transform duration-200",
          zooming && "scale-[2]"
        )}
        style={
          zooming
            ? { transformOrigin: `${position.x}% ${position.y}%` }
            : undefined
        }
        sizes="(max-width: 1024px) 100vw, 50vw"
        priority
      />
    </div>
  );
}
