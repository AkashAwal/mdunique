"use client";

import Image from "next/image";
import { useState } from "react";

/** Fills its (positioned) parent. Shimmer placeholder, then fade in, like the theme's lazy images. */
export function Img({ src, alt, sizes = "100vw", priority, contain, className = "" }: {
  src: string; alt: string; sizes?: string; priority?: boolean; contain?: boolean; className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span className={`absolute inset-0 block overflow-hidden ${className}`}>
      {!loaded && !priority && (
        <span className="absolute inset-0 bg-black/2">
          <span className="animate-shimmer absolute inset-0 bg-linear-to-r from-transparent via-black/3 to-transparent" />
        </span>
      )}
      <Image
        ref={(node) => { if (node?.complete && node.naturalWidth) setLoaded(true); }}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        onLoad={() => setLoaded(true)}
        className={`${contain ? "object-contain" : "object-cover"} ${loaded || priority ? "opacity-100" : "opacity-0"}`}
      />
    </span>
  );
}
