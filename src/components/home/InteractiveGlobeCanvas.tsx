"use client";

import { useEffect, useRef } from "react";
import { Globe2 } from "lucide-react";
import { WORLD_LANDMASSES, type LonLat } from "@/data/worldMapPolygons";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

interface GlobeHub {
  lat: number;
  lon: number;
  label: string;
  isOrigin?: boolean;
}

const DESTINATION_HUBS: readonly GlobeHub[] = [
  { lat: 27.68, lon: 84.43, label: "Nepal", isOrigin: true },
  { lat: -33.86, lon: 151.2, label: "Australia" },
  { lat: -36.84, lon: 174.76, label: "New Zealand" },
  { lat: 51.5, lon: -0.12, label: "UK" },
  { lat: 40.71, lon: -74.0, label: "USA" },
  { lat: 48.85, lon: 10.5, label: "Europe" },
] as const;

function projectPoint(
  lonDeg: number,
  latDeg: number,
  rotY: number,
  tiltX: number,
  radius: number,
  cx: number,
  cy: number
) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180 + rotY;

  const x0 = radius * Math.cos(lat) * Math.sin(lon);
  const y0 = -radius * Math.sin(lat);
  const z0 = radius * Math.cos(lat) * Math.cos(lon);

  const cosT = Math.cos(tiltX);
  const sinT = Math.sin(tiltX);
  const y1 = y0 * cosT - z0 * sinT;
  const z1 = y0 * sinT + z0 * cosT;

  return { x: cx + x0, y: cy + y1, z: z1 };
}

function traceSphericalPolygon(
  ctx: CanvasRenderingContext2D,
  polygon: readonly LonLat[],
  rotY: number,
  tiltX: number,
  radius: number,
  cx: number,
  cy: number
): boolean {
  let frontCount = 0;
  const projected = polygon.map(([lon, lat]) => {
    const p = projectPoint(lon, lat, rotY, tiltX, radius, cx, cy);
    if (p.z >= 0) frontCount++;
    return p;
  });

  if (frontCount === 0) return false;

  ctx.beginPath();
  projected.forEach((p, idx) => {
    let px = p.x;
    let py = p.y;
    if (p.z < 0) {
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy) || 1;
      px = cx + (dx / dist) * radius;
      py = cy + (dy / dist) * radius;
    }
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  return true;
}

/**
 * Full-3D Interactive Earth Globe (any-direction yaw + pitch drag with smooth inertia).
 * - Deep navy ocean sphere with specular highlight, atmospheric Fresnel rim, and terminator shadow.
 * - Real world continents rendered in Study Quest Blue & White palette.
 * - Drag in any direction (horizontal + vertical) to inspect Australia, NZ, UK, USA, Europe, and Nepal.
 * - Pauses automatically when off-screen and provides a static fallback for reduced motion.
 */
export function InteractiveGlobeCanvas({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let rotY = -1.45;
    let tiltX = 0.28;
    let velY = 0;
    let velX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;
    let pulsePhase = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    function onPointerDown(e: PointerEvent) {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = 0;
      velX = 0;
      canvas?.setPointerCapture(e.pointerId);
    }

    function onPointerMove(e: PointerEvent) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const deltaRot = dx * 0.0075;
      const deltaTilt = dy * 0.0075;
      rotY += deltaRot;
      tiltX = Math.max(-1.25, Math.min(1.25, tiltX + deltaTilt));

      velY = deltaRot;
      velX = deltaTilt;
    }

    function onPointerUp(e: PointerEvent) {
      isDragging = false;
      try {
        canvas?.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if not captured
      }
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    function render() {
      if (!canvas || !ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (width > 0 && height > 0) {
        if (
          canvas.width !== Math.round(width * dpr) ||
          canvas.height !== Math.round(height * dpr)
        ) {
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
        }

        if (isVisible) {
          pulsePhase += 0.04;
          if (!isDragging) {
            rotY += 0.0028 + velY;
            tiltX = Math.max(-1.25, Math.min(1.25, tiltX + velX));
            velY *= 0.93;
            velX *= 0.93;
          }

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, width, height);

          const cx = width / 2;
          const cy = height / 2;
          const radius = Math.min(width, height) * 0.41;

          // 1. Multi-layer atmospheric Fresnel outer glow
          const halo = ctx.createRadialGradient(
            cx,
            cy,
            radius * 0.82,
            cx,
            cy,
            radius * 1.24
          );
          halo.addColorStop(0, "rgba(124, 192, 250, 0.34)");
          halo.addColorStop(0.5, "rgba(30, 115, 190, 0.16)");
          halo.addColorStop(1, "rgba(11, 31, 58, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
          ctx.fill();

          // 2. Realistic Ocean Sphere with sunlit upper-left & deep night terminator
          const oceanGrad = ctx.createRadialGradient(
            cx - radius * 0.36,
            cy - radius * 0.36,
            radius * 0.06,
            cx + radius * 0.15,
            cy + radius * 0.15,
            radius * 1.15
          );
          oceanGrad.addColorStop(0, "#2A73BC");
          oceanGrad.addColorStop(0.32, "#145DA0");
          oceanGrad.addColorStop(0.7, "#0B2444");
          oceanGrad.addColorStop(1, "#040E1D");

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.clip();

          ctx.fillStyle = oceanGrad;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          // 3. Subtle Lat / Lon Graticule
          ctx.strokeStyle = "rgba(232, 241, 250, 0.08)";
          ctx.lineWidth = 0.75;

          for (let lat = -60; lat <= 60; lat += 30) {
            ctx.beginPath();
            let started = false;
            for (let lon = -180; lon <= 180; lon += 8) {
              const p = projectPoint(lon, lat, rotY, tiltX, radius, cx, cy);
              if (p.z >= 0) {
                if (!started) {
                  ctx.moveTo(p.x, p.y);
                  started = true;
                } else {
                  ctx.lineTo(p.x, p.y);
                }
              } else {
                started = false;
              }
            }
            ctx.stroke();
          }

          for (let lon = -180; lon < 180; lon += 30) {
            ctx.beginPath();
            let started = false;
            for (let lat = -85; lat <= 85; lat += 6) {
              const p = projectPoint(lon, lat, rotY, tiltX, radius, cx, cy);
              if (p.z >= 0) {
                if (!started) {
                  ctx.moveTo(p.x, p.y);
                  started = true;
                } else {
                  ctx.lineTo(p.x, p.y);
                }
              } else {
                started = false;
              }
            }
            ctx.stroke();
          }

          // 4. Rendered Earth Continents with subtle 3D elevation tint
          for (const landmass of WORLD_LANDMASSES) {
            const visible = traceSphericalPolygon(
              ctx,
              landmass,
              rotY,
              tiltX,
              radius,
              cx,
              cy
            );
            if (!visible) continue;
            ctx.fillStyle = "rgba(202, 228, 252, 0.34)";
            ctx.fill();
            ctx.strokeStyle = "rgba(232, 241, 250, 0.68)";
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }

          // 5. Realistic Specular Sun Glint + Terminator Limb Shadow
          const spec = ctx.createRadialGradient(
            cx - radius * 0.38,
            cy - radius * 0.38,
            0,
            cx - radius * 0.38,
            cy - radius * 0.38,
            radius * 0.72
          );
          spec.addColorStop(0, "rgba(255, 255, 255, 0.16)");
          spec.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = spec;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          const shadow = ctx.createRadialGradient(
            cx - radius * 0.2,
            cy - radius * 0.2,
            radius * 0.45,
            cx,
            cy,
            radius
          );
          shadow.addColorStop(0, "rgba(4, 14, 29, 0)");
          shadow.addColorStop(0.76, "rgba(4, 14, 29, 0.15)");
          shadow.addColorStop(1, "rgba(2, 8, 18, 0.68)");
          ctx.fillStyle = shadow;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          // Inner atmospheric rim
          ctx.strokeStyle = "rgba(186, 224, 255, 0.35)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
          ctx.stroke();

          ctx.restore();

          // 6. Destination Hubs & Great-Circle Arcs from Nepal
          const origin = projectPoint(
            DESTINATION_HUBS[0].lon,
            DESTINATION_HUBS[0].lat,
            rotY,
            tiltX,
            radius,
            cx,
            cy
          );

          for (const hub of DESTINATION_HUBS) {
            const p = projectPoint(hub.lon, hub.lat, rotY, tiltX, radius, cx, cy);
            if (p.z < -radius * 0.05) continue;

            const depthAlpha = Math.max(0.35, Math.min(1, (p.z + radius * 0.2) / radius));

            if (!hub.isOrigin && origin.z > -radius * 0.15) {
              ctx.strokeStyle = `rgba(232, 241, 250, ${(0.48 * depthAlpha).toFixed(2)})`;
              ctx.lineWidth = 1.25;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(origin.x, origin.y);
              ctx.quadraticCurveTo(
                (origin.x + p.x) / 2,
                Math.min(origin.y, p.y) - 26,
                p.x,
                p.y
              );
              ctx.stroke();
              ctx.setLineDash([]);
            }

            if (hub.isOrigin) {
              const ringR = 7 + Math.sin(pulsePhase) * 2.5;
              ctx.strokeStyle = "rgba(214, 28, 28, 0.55)";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, ringR, 0, Math.PI * 2);
              ctx.stroke();
            }

            ctx.fillStyle = hub.isOrigin ? "#D61C1C" : `rgba(255, 255, 255, ${depthAlpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, hub.isOrigin ? 4.5 : 3.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = `rgba(255, 255, 255, ${(0.75 * depthAlpha).toFixed(2)})`;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.arc(p.x, p.y, hub.isOrigin ? 8 : 6, 0, Math.PI * 2);
            ctx.stroke();

            ctx.font = "600 10.5px Inter, sans-serif";
            ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha.toFixed(2)})`;
            ctx.fillText(hub.label, p.x + 10, p.y + 3.5);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    }

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div
        className={`flex h-68 w-68 flex-col items-center justify-center rounded-full border border-sq-white/25 bg-sq-white/5 text-center ${className}`}
      >
        <Globe2 className="h-16 w-16 text-sq-ice" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-sq-ice/80">
          Global Network
        </p>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Earth globe — drag in any direction to rotate between Nepal, Australia, New Zealand, the UK, the USA, and Europe"
      className={`h-80 w-full max-w-[340px] cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
    />
  );
}
