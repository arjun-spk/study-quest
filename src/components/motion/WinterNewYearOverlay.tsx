"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface Snowflake {
  x: number;
  y: number;
  r: number;
  z: number; // 0 = far, 1 = mid, 2 = near (bokeh foreground)
  speedY: number;
  speedX: number;
  opacity: number;
  swayPhase: number;
  twinkleSpeed: number;
}

/**
 * Landing-Page-Only Realistic 3D Winter & New Year Overlay.
 * - 3-depth-layer parallax snowfall (crisp far flurries, soft mid snow, blurred foreground bokeh flakes)
 *   with subtle sinusoidal wind gusts and gentle glint twinkle.
 * - Volumetric, shaded 3D-style Santa sleigh & galloping reindeer team gliding left-to-right
 *   with warm golden lantern glow and stardust wake.
 * - Non-blocking (`pointer-events-none`), pauses when tab is hidden, and disabled for `prefers-reduced-motion`.
 */
export function WinterNewYearOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isHidden = document.hidden;

    const createFlake = (randomY: boolean): Snowflake => {
      const roll = Math.random();
      const z = roll < 0.55 ? 0 : roll < 0.87 ? 1 : 2;
      const r =
        z === 0
          ? 0.8 + Math.random() * 1.1
          : z === 1
            ? 1.8 + Math.random() * 1.8
            : 3.6 + Math.random() * 3.4;
      const speedY =
        z === 0
          ? 0.22 + Math.random() * 0.28
          : z === 1
            ? 0.45 + Math.random() * 0.42
            : 0.78 + Math.random() * 0.65;
      const opacity =
        z === 0
          ? 0.22 + Math.random() * 0.28
          : z === 1
            ? 0.42 + Math.random() * 0.34
            : 0.22 + Math.random() * 0.26;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -14 - Math.random() * 40,
        r,
        z,
        speedY,
        speedX: (z + 1) * 0.08 + (Math.random() - 0.5) * 0.22,
        opacity,
        swayPhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.8 + Math.random() * 1.8,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: 82 }, () => createFlake(true));

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onVisibilityChange() {
      isHidden = document.hidden;
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    let tick = 0;
    function render() {
      if (!ctx) return;
      if (!isHidden) {
        tick += 0.014;
        const windGust = Math.sin(tick * 0.45) * 0.32;
        ctx.clearRect(0, 0, width, height);

        for (const f of flakes) {
          const depthFactor = 0.7 + f.z * 0.55;
          f.y += f.speedY;
          f.x += (f.speedX + windGust) * depthFactor + Math.sin(tick + f.swayPhase) * (0.2 + f.z * 0.16);

          if (f.y > height + 18) {
            Object.assign(f, createFlake(false));
          }
          if (f.x > width + 18) f.x = -18;
          if (f.x < -18) f.x = width + 18;

          const twinkle = 0.82 + Math.sin(tick * f.twinkleSpeed + f.swayPhase) * 0.18;
          const alpha = Math.max(0.08, Math.min(0.92, f.opacity * twinkle));

          if (f.z === 2) {
            // Near foreground soft bokeh radial snowflake for true 3D depth
            const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
            grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(2)})`);
            grad.addColorStop(0.55, `rgba(220, 238, 255, ${(alpha * 0.5).toFixed(2)})`);
            grad.addColorStop(1, "rgba(220, 238, 255, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(244, 250, 255, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* 3D Depth-Layered Falling Snow */}
      <canvas ref={canvasRef} className="h-full w-full" />

      {/* Volumetric 3D-Shaded Santa Sleigh & Reindeer Team */}
      <motion.div
        initial={{ x: "-320px", y: 0, rotate: -2, scale: 0.92, opacity: 0 }}
        animate={{
          x: ["-320px", "22vw", "52vw", "82vw", "114vw"],
          y: [18, -16, 12, -22, 6],
          rotate: [-3, -1.5, 1.5, -2, 0.5],
          scale: [0.84, 0.98, 1.04, 0.96, 0.88],
          opacity: [0, 0.95, 0.98, 0.92, 0],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          repeatDelay: 6,
          ease: "linear",
        }}
        style={{ transformPerspective: 900 }}
        className="absolute left-0 top-24 sm:top-28"
      >
        <div className="relative flex items-center">
          {/* Warm Golden Stardust Wake */}
          <div className="relative -mr-3 h-3 w-28 overflow-visible">
            <div className="h-full w-full rounded-full bg-gradient-to-l from-amber-200/75 via-sky-100/35 to-transparent blur-[3px]" />
            <span className="absolute right-6 top-0 h-1.5 w-1.5 rounded-full bg-amber-100/90 blur-[0.5px]" />
            <span className="absolute right-14 top-2 h-1 w-1 rounded-full bg-white/85" />
            <span className="absolute right-20 -top-1 h-1 w-1 rounded-full bg-amber-200/80" />
          </div>

          <svg
            viewBox="0 0 260 68"
            fill="none"
            className="h-12 w-48 drop-shadow-[0_10px_22px_rgba(7,21,41,0.45)] sm:h-15 sm:w-60"
          >
            <defs>
              <linearGradient id="sqSleighBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="52%" stopColor="#991B1B" />
                <stop offset="100%" stopColor="#5C0E0E" />
              </linearGradient>
              <linearGradient id="sqGoldTrim" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="55%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#92400E" />
              </linearGradient>
              <linearGradient id="sqDeerCoat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B45309" />
                <stop offset="55%" stopColor="#78350F" />
                <stop offset="100%" stopColor="#451A03" />
              </linearGradient>
              <radialGradient id="sqLanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="sqRudolphGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ornate Golden Sleigh Runners (3D Depth) */}
            <path
              d="M18 52 H80 C90 52 96 47 98 39 C99 35 95 33 93 36"
              stroke="url(#sqGoldTrim)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M32 52 V45 M66 52 V45"
              stroke="url(#sqGoldTrim)"
              strokeWidth="2.2"
            />

            {/* Gift Sack & Presents */}
            <ellipse cx="32" cy="27" rx="10" ry="8" fill="#7F1D1D" stroke="#450A0A" strokeWidth="1" />
            <rect x="26" y="18" width="9" height="8" rx="1.5" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="0.9" />
            <rect x="34" y="21" width="7" height="7" rx="1.2" fill="#047857" stroke="#A7F3D0" strokeWidth="0.8" />

            {/* Volumetric Sleigh Body */}
            <path
              d="M22 46 L16 28 C16 24 22 23 26 26 L36 33 H68 L78 40 C83 41 88 37 89 33 C89 41 83 47 72 47 H28 C24 47 22 46 22 46 Z"
              fill="url(#sqSleighBody)"
              stroke="url(#sqGoldTrim)"
              strokeWidth="1.6"
            />
            {/* Sleigh Highlight Rim */}
            <path d="M26 35 H66 L76 41" stroke="#FCA5A5" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />

            {/* Front Warm Sleigh Lantern */}
            <circle cx="88" cy="31" r="9" fill="url(#sqLanternGlow)" />
            <circle cx="88" cy="31" r="2.6" fill="#FEF9C3" />

            {/* Shaded Santa Figure */}
            <path
              d="M46 33 C46 24 51 20 57 20 C62 20 66 24 66 33 Z"
              fill="url(#sqSleighBody)"
            />
            <path d="M46 31 H66" stroke="#F8FAFC" strokeWidth="2.8" strokeLinecap="round" />
            {/* Face & White Beard */}
            <circle cx="56" cy="17" r="4.8" fill="#FDE6D2" />
            <path d="M51.5 18 C52 24 59 24.5 60.5 18 Z" fill="#FFFFFF" />
            {/* Hat */}
            <path d="M50.5 15 L56.5 6 L63 14 Z" fill="#DC2626" />
            <path d="M50 15 H63" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="64" cy="13.5" r="2" fill="#FFFFFF" />

            {/* Golden Reins */}
            <path
              d="M66 27 Q 108 24, 152 30 Q 178 33, 212 26"
              stroke="url(#sqGoldTrim)"
              strokeOpacity="0.78"
              strokeWidth="1.15"
            />

            {/* Back Reindeer (Layered Depth) */}
            <g transform="translate(122, 18)">
              <ellipse cx="18" cy="19" rx="13" ry="5.5" fill="url(#sqDeerCoat)" />
              <path d="M27 17 L34 9" stroke="#78350F" strokeWidth="4.8" strokeLinecap="round" />
              <ellipse cx="36" cy="8" rx="4.5" ry="3.2" fill="#92400E" />
              <path d="M36 5 L38 -1 M34 5 L31 0" stroke="#FDE68A" strokeWidth="1.1" strokeLinecap="round" />
              <path d="M10 23 L4 32 M16 23 L14 33 M24 22 L30 31" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 14 H24" stroke="#DC2626" strokeWidth="2.2" />
            </g>

            {/* Lead Reindeer (Rudolph) */}
            <g transform="translate(182, 14)">
              <ellipse cx="18" cy="19" rx="13.5" ry="5.8" fill="url(#sqDeerCoat)" />
              <path d="M28 17 L35 9" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="37" cy="8" rx="4.8" ry="3.4" fill="#B45309" />
              <path d="M37 5 L40 -2 M35 5 L32 0" stroke="#FEF08A" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M10 23 L3 32 M17 23 L15 33 M25 22 L33 30" stroke="#451A03" strokeWidth="2.1" strokeLinecap="round" />
              <path d="M13 14 H25" stroke="#DC2626" strokeWidth="2.4" />
              <circle cx="42" cy="8.5" r="7.5" fill="url(#sqRudolphGlow)" />
              <circle cx="42" cy="8.5" r="2.1" fill="#EF4444" />
            </g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
