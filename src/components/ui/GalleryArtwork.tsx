import { Camera, ImageIcon } from "lucide-react";
import type { GalleryItem } from "@/types";

interface GalleryArtworkProps {
  item: GalleryItem;
  className?: string;
}

const PALETTE_CLASSES: Record<GalleryItem["palette"], string> = {
  navy: "from-[#0B1F3A] via-[#13345D] to-[#145DA0] text-sq-white",
  royal: "from-[#145DA0] via-[#1A6DB5] to-[#1E73BE] text-sq-white",
  cobalt: "from-[#1E73BE] via-[#145DA0] to-[#0B1F3A] text-sq-white",
  ice: "from-[#E8F1FA] via-[#F4F8FC] to-[#D6E4F2] text-sq-navy",
};

/**
 * Clearly labelled placeholder frame for Gallery items until official
 * Study Quest photographs are supplied (Change Request 02 policy).
 */
export function GalleryArtwork({ item, className = "" }: GalleryArtworkProps) {
  const isLight = item.palette === "ice";

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br p-6 text-center ${PALETTE_CLASSES[item.palette]} ${className}`}
    >
      {/* Subtle geometric rings */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border ${
          isLight ? "border-sq-royal/15" : "border-sq-white/12"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full border ${
          isLight ? "border-sq-royal/10" : "border-sq-white/10"
        }`}
      />

      <div
        className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${
          isLight
            ? "bg-sq-white text-sq-royal shadow-sm"
            : "bg-sq-white/15 text-sq-white backdrop-blur-xs"
        }`}
      >
        {item.category === "Office" ? (
          <ImageIcon className="h-5 w-5" />
        ) : (
          <Camera className="h-5 w-5" />
        )}
      </div>

      <span
        className={`relative mt-3 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
          isLight
            ? "bg-sq-white/90 text-sq-royal"
            : "bg-sq-white/15 text-sq-ice"
        }`}
      >
        Placeholder Asset
      </span>
      <p
        className={`relative mt-2 max-w-[210px] text-xs leading-relaxed ${
          isLight ? "text-sq-navy/70" : "text-sq-white/75"
        }`}
      >
        Official Study Quest photo will replace this frame
      </p>
    </div>
  );
}
