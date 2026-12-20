import React, { useState } from "react";
import { imageUrl } from "../lib/product";

// Product photo on the "light table": a flat cool panel, photo contained, never cropped.
const ProductImage = ({ src, alt, className = "", imgClassName = "", resolved = false, compact = false }) => {
  const [failed, setFailed] = useState(false);
  const url = resolved ? src : imageUrl(src);
  const initials = (alt || "")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div className={`relative overflow-hidden bg-table ${className}`}>
      {url && !failed ? (
        <img
          src={url}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-contain mix-blend-multiply ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-steel">
          <span className={`condensed font-extrabold text-steel/50 ${compact ? "text-lg" : "text-4xl"}`}>{initials}</span>
          {!compact && <span className="text-xs">Photo coming soon</span>}
        </div>
      )}
    </div>
  );
};

export default ProductImage;
