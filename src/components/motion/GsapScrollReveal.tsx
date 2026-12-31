"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadGsapWithScrollTrigger, prefersReducedMotion } from "@/lib/animation/gsap";

interface GsapScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Vertical parallax/entrance travel in pixels. */
  yOffset?: number;
  /** Initial scale for entrance choreography (1 = no scale). */
  scaleFrom?: number;
  /** Optional scrub mode for subtle scroll-linked depth. */
  scrub?: boolean;
}

/**
 * Progressive-enhancement GSAP + ScrollTrigger container.
 * Content remains visible by default if JS or reduced-motion applies.
 */
export function GsapScrollReveal({
  children,
  className = "",
  yOffset = 28,
  scaleFrom = 0.985,
  scrub = false,
}: GsapScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    let ctx: { revert: () => void } | null = null;
    let active = true;

    void loadGsapWithScrollTrigger().then(({ gsap }) => {
      if (!active || !ref.current) return;
      ctx = gsap.context(() => {
        if (scrub) {
          gsap.fromTo(
            el,
            { y: yOffset },
            {
              y: -yOffset * 0.45,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        } else {
          gsap.from(el, {
            y: yOffset,
            scale: scaleFrom,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        }
      }, el);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, [yOffset, scaleFrom, scrub]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
