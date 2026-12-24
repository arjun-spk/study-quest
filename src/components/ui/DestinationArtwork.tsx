import Image from "next/image";
import { DESTINATIONS } from "@/lib/brand";
import type { DestinationSlug } from "@/types";

interface DestinationArtworkProps {
  slug: DestinationSlug;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Renders the official destination photograph from `/public/images/`
 * (`Aus.jpeg`, `NZ.jpeg`, `UK.jpeg`, `US.jpeg`, `EU.jpeg`) via Next.js `<Image>`
 * optimization for crisp loading and responsive sizing.
 */
export function DestinationArtwork({
  slug,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: DestinationArtworkProps) {
  const dest = DESTINATIONS.find((d) => d.slug === slug) ?? DESTINATIONS[0];

  return (
    <div className={`relative h-full w-full overflow-hidden bg-sq-navy ${className}`}>
      <Image
        src={dest.imagePath}
        alt={dest.imageAlt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-center"
      />
    </div>
  );
}
