import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

interface MediaSlotProps {
  ratio: string;
  src?: string;
  alt: string;
  fallback: ReactNode;
  priority?: boolean;
  className?: string;
  sizes?: string;
}

/**
 * Media slot (§4). Renders next/image when `src` is set in content/media.ts,
 * otherwise the generated fallback (SVG/canvas). Ratio is reserved to avoid CLS.
 */
export function MediaSlot({ ratio, src, alt, fallback, priority, className = "", sizes = "100vw" }: MediaSlotProps) {
  return (
    <div
      className={`relative aspect-(--ratio) w-full overflow-hidden ${className}`}
      style={{ "--ratio": ratio } as CSSProperties}
      data-media-slot=""
    >
      {src ? <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" /> : fallback}
    </div>
  );
}
