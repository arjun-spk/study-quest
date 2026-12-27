"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Filter,
  ImageOff,
  X,
} from "lucide-react";
import { GalleryArtwork } from "@/components/ui/GalleryArtwork";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/data/gallery";
import { MOTION_EASE } from "@/lib/animation/presets";
import type { GalleryCategory, GalleryItem } from "@/types";

export function GalleryExperience() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems: readonly GalleryItem[] = useMemo(() => {
    if (activeCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  // Keyboard navigation for lightbox (Escape, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrevious, showNext]);

  function handleCategoryChange(category: GalleryCategory) {
    setActiveCategory(category);
    setSelectedIndex(null);
  }

  return (
    <div>
      {/* Filter Controls */}
      <div className="mb-8 flex flex-col gap-4 border-b border-sq-ice pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-sq-white"
                    : "border border-sq-ice bg-sq-white text-sq-navy/80 hover:border-sq-royal/40 hover:text-sq-royal"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sq-gallery-filter-pill"
                    transition={{ duration: 0.28, ease: MOTION_EASE.outExpo }}
                    className="absolute inset-0 -z-10 rounded-full bg-sq-royal"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>

        <p className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-sq-navy/65">
          <Filter className="h-3.5 w-3.5 text-sq-royal" />
          Showing {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "item" : "items"}
        </p>
      </div>

      {/* Responsive Grid */}
      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-sq-royal/25 bg-sq-mist px-6 py-16 text-center">
          <ImageOff className="h-10 w-10 text-sq-royal/60" />
          <h3 className="mt-4 text-lg font-semibold text-sq-navy">
            No items in this category yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-sq-navy/65">
            No photos are available under this category right now.
          </p>
          <button
            type="button"
            onClick={() => handleCategoryChange("All")}
            className="mt-5 rounded-lg bg-sq-royal px-4 py-2 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-cobalt"
          >
            Show All Categories
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: MOTION_EASE.outExpo }}
                className="group overflow-hidden rounded-2xl border border-sq-ice bg-sq-white shadow-sq-card transition-shadow duration-300 hover:shadow-sq-card-hover"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="relative block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sq-cobalt"
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                    <GalleryArtwork item={item} />
                  </div>
                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-sq-navy/75 text-sq-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-sq-white/95 px-2.5 py-1 text-[11px] font-semibold text-sq-royal shadow-xs">
                    {item.category}
                  </span>
                </button>
                <div className="p-5">
                  <h3 className="text-base font-bold text-sq-navy transition-colors group-hover:text-sq-royal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-sq-navy/70">
                    {item.description}
                  </p>
                  <p className="mt-3 text-xs font-medium text-sq-navy/50">
                    {item.dateLabel}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sq-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-sq-navy/88 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-sq-white shadow-2xl"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between border-b border-sq-ice px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-sq-ice px-3 py-1 text-xs font-semibold text-sq-royal">
                    {activeItem.category}
                  </span>
                  <span className="text-xs font-medium text-sq-navy/55">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sq-ice text-sq-navy transition-colors hover:bg-sq-mist"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Lightbox Media */}
              <div className="relative aspect-[16/10] w-full bg-sq-navy">
                <GalleryArtwork
                  item={activeItem}
                  fit="contain"
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                />

                {/* Prev / Next Controls */}
                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevious}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-sq-white/95 text-sq-navy shadow-md transition-transform hover:scale-105 hover:bg-sq-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-sq-white/95 text-sq-navy shadow-md transition-transform hover:scale-105 hover:bg-sq-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Lightbox Details */}
              <div className="p-5 sm:p-6">
                <h3
                  id="sq-lightbox-title"
                  className="text-xl font-bold text-sq-navy"
                >
                  {activeItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sq-navy/75">
                  {activeItem.description}
                </p>
                <p className="mt-3 text-xs font-medium text-sq-navy/50">
                  {activeItem.dateLabel} · Use arrow keys to navigate or Esc to
                  close
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
