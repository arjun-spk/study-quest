import Image from "next/image";
import type { GalleryItem } from "@/types";

interface GalleryArtworkProps {
  item: GalleryItem;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
}

export function GalleryArtwork({
  item,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  fit = "cover",
}: GalleryArtworkProps) {
  if (!item.imageSrc) {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-gradient-to-br from-sq-navy via-sq-royal to-sq-cobalt text-sq-white ${className}`}
      >
        <span className="text-sm font-semibold">{item.title}</span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-sq-navy/5 ${className}`}>
      <Image
        src={item.imageSrc}
        alt={item.title}
        fill
        priority={priority}
        sizes={sizes}
        className={
          fit === "contain"
            ? "object-contain object-center"
            : "object-cover object-center"
        }
      />
    </div>
  );
}
