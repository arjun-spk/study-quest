"use client";

import { useEffect, useRef } from "react";
import { Globe2 } from "lucide-react";
import { WORLD_LANDMASSES, type LonLat } from "@/data/worldMapPolygons";
import { usePrefersReducedMotion } from "@/hooks/useMotionPreferences";

type FlagId = "NP" | "AU" | "NZ" | "GB" | "US" | "KR" | "EU";

interface GlobeHub {
  id: FlagId;
  lat: number;
  lon: number;
  label: string;
  subtitle: string;
  isOrigin?: boolean;
}

const DESTINATION_HUBS: readonly GlobeHub[] = [
  { id: "NP", lat: 27.68, lon: 84.43, label: "Nepal", subtitle: "Chitwan · Origin", isOrigin: true },
  { id: "AU", lat: -33.86, lon: 151.2, label: "Australia", subtitle: "AUD" },
  { id: "NZ", lat: -36.84, lon: 174.76, label: "New Zealand", subtitle: "NZD" },
  { id: "GB", lat: 51.5, lon: -0.12, label: "UK", subtitle: "GBP" },
  { id: "US", lat: 40.71, lon: -74.0, label: "USA", subtitle: "USD" },
  { id: "KR", lat: 37.56, lon: 126.97, label: "South Korea", subtitle: "KRW · Opens Jan 8" },
  { id: "EU", lat: 48.85, lon: 10.5, label: "Europe", subtitle: "EUR" },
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
): { visible: boolean; avgLat: number } {
  let frontCount = 0;
  let latSum = 0;
  const projected = polygon.map(([lon, lat]) => {
    latSum += Math.abs(lat);
    const p = projectPoint(lon, lat, rotY, tiltX, radius, cx, cy);
    if (p.z >= 0) frontCount++;
    return p;
  });

  if (frontCount === 0) return { visible: false, avgLat: 0 };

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
  return { visible: true, avgLat: latSum / Math.max(1, polygon.length) };
}

/** Draws crisp vector country flags inside a circular medallion on the 3D globe. */
function drawFlagMedallion(
  ctx: CanvasRenderingContext2D,
  id: FlagId,
  x: number,
  y: number,
  r: number,
  alpha: number
) {
  ctx.save();
  ctx.globalAlpha = alpha;

  // Soft drop shadow behind medallion
  ctx.shadowColor = "rgba(4, 14, 29, 0.55)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  ctx.shadowColor = "transparent";
  ctx.clip();

  const left = x - r;
  const top = y - r;
  const size = r * 2;

  switch (id) {
    case "NP": {
      // White medallion with Nepal's iconic crimson & navy double-pennant flag
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(left, top, size, size);

      const px = x - r * 0.42;
      const py = y - r * 0.58;
      const pw = r * 0.92;
      const ph = r * 1.16;

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + pw, py + ph * 0.36);
      ctx.lineTo(px + pw * 0.42, py + ph * 0.36);
      ctx.lineTo(px + pw, py + ph * 0.88);
      ctx.lineTo(px, py + ph * 0.88);
      ctx.closePath();
      ctx.fillStyle = "#DC143C";
      ctx.fill();
      ctx.lineWidth = Math.max(1, r * 0.12);
      ctx.strokeStyle = "#003893";
      ctx.stroke();

      // Sun & moon emblem
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(px + pw * 0.28, py + ph * 0.66, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px + pw * 0.26, py + ph * 0.27, r * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case "AU": {
      // Deep royal navy + Union Jack canton + white Commonwealth & Southern Cross stars
      ctx.fillStyle = "#012169";
      ctx.fillRect(left, top, size, size);

      // Mini Union Jack canton (top-left)
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(left, top + r * 0.42, r, r * 0.22);
      ctx.fillRect(left + r * 0.4, top, r * 0.22, r);
      ctx.fillStyle = "#E4002B";
      ctx.fillRect(left, top + r * 0.47, r, r * 0.12);
      ctx.fillRect(left + r * 0.45, top, r * 0.12, r);

      // Stars
      ctx.fillStyle = "#FFFFFF";
      const auStars = [
        [x + r * 0.42, y - r * 0.32, r * 0.11],
        [x + r * 0.56, y + r * 0.04, r * 0.1],
        [x + r * 0.32, y + r * 0.34, r * 0.1],
        [x - r * 0.36, y + r * 0.36, r * 0.14],
      ];
      for (const [sx, sy, sr] of auStars) {
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case "NZ": {
      // Deep royal navy + Union Jack canton + Red Southern Cross stars with white outline
      ctx.fillStyle = "#00247D";
      ctx.fillRect(left, top, size, size);

      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(left, top + r * 0.42, r, r * 0.22);
      ctx.fillRect(left + r * 0.4, top, r * 0.22, r);
      ctx.fillStyle = "#CC142B";
      ctx.fillRect(left, top + r * 0.47, r, r * 0.12);
      ctx.fillRect(left + r * 0.45, top, r * 0.12, r);

      const nzStars = [
        [x + r * 0.42, y - r * 0.34],
        [x + r * 0.58, y + r * 0.02],
        [x + r * 0.25, y + r * 0.04],
        [x + r * 0.4, y + r * 0.42],
      ];
      for (const [sx, sy] of nzStars) {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(sx, sy, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#CC142B";
        ctx.beginPath();
        ctx.arc(sx, sy, r * 0.085, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case "GB": {
      // Union Jack
      ctx.fillStyle = "#012169";
      ctx.fillRect(left, top, size, size);

      // Diagonal white saltire
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = r * 0.34;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(left + size, top + size);
      ctx.moveTo(left + size, top);
      ctx.lineTo(left, top + size);
      ctx.stroke();

      // Diagonal red saltire
      ctx.strokeStyle = "#C8102E";
      ctx.lineWidth = r * 0.16;
      ctx.beginPath();
      ctx.moveTo(left, top);
      ctx.lineTo(left + size, top + size);
      ctx.moveTo(left + size, top);
      ctx.lineTo(left, top + size);
      ctx.stroke();

      // Cross of St George (white + red)
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(left, y - r * 0.24, size, r * 0.48);
      ctx.fillRect(x - r * 0.24, top, r * 0.48, size);
      ctx.fillStyle = "#C8102E";
      ctx.fillRect(left, y - r * 0.14, size, r * 0.28);
      ctx.fillRect(x - r * 0.14, top, r * 0.28, size);
      break;
    }

    case "US": {
      // Stripes + blue canton
      const stripeH = size / 7;
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#B22234" : "#FFFFFF";
        ctx.fillRect(left, top + i * stripeH, size, stripeH + 0.5);
      }
      ctx.fillStyle = "#3C3B6E";
      ctx.fillRect(left, top, r * 1.05, r * 1.05);

      ctx.fillStyle = "#FFFFFF";
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          ctx.beginPath();
          ctx.arc(
            left + r * (0.28 + col * 0.26),
            top + r * (0.28 + row * 0.26),
            r * 0.06,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      break;
    }

    case "KR": {
      // South Korea Taegeukgi: white field, red/blue Taegeuk circle, 4 corner trigrams
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(left, top, size, size);

      // Upper red semicircle
      ctx.fillStyle = "#CD2E3A";
      ctx.beginPath();
      ctx.arc(x, y, r * 0.42, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();

      // Lower blue semicircle
      ctx.fillStyle = "#0047A0";
      ctx.beginPath();
      ctx.arc(x, y, r * 0.42, 0, Math.PI, false);
      ctx.closePath();
      ctx.fill();

      // Four black corner trigram bars
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = Math.max(1, r * 0.14);
      ctx.beginPath();
      ctx.moveTo(x - r * 0.62, y - r * 0.45);
      ctx.lineTo(x - r * 0.36, y - r * 0.66);
      ctx.moveTo(x + r * 0.36, y - r * 0.66);
      ctx.lineTo(x + r * 0.62, y - r * 0.45);
      ctx.moveTo(x - r * 0.62, y + r * 0.45);
      ctx.lineTo(x - r * 0.36, y + r * 0.66);
      ctx.moveTo(x + r * 0.36, y + r * 0.66);
      ctx.lineTo(x + r * 0.62, y + r * 0.45);
      ctx.stroke();
      break;
    }

    case "EU": {
      // European Union royal blue + 12 gold stars ring
      ctx.fillStyle = "#003399";
      ctx.fillRect(left, top, size, size);

      ctx.fillStyle = "#FFCC00";
      const ringR = r * 0.56;
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI * 2) / 12;
        const sx = x + Math.cos(angle) * ringR;
        const sy = y + Math.sin(angle) * ringR;
        ctx.beginPath();
        ctx.arc(sx, sy, r * 0.085, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
  }

  ctx.restore();

  // Crisp glossy border ring around flag medallion
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = id === "NP" ? "#F59E0B" : "rgba(255, 255, 255, 0.92)";
  ctx.lineWidth = id === "NP" ? 2 : 1.5;
  ctx.stroke();
  ctx.restore();
}

/**
 * Realistic 3D Interactive Earth Globe with Country Flag Medallions.
 * - Natural terrain-toned continents (emerald lowlands, temperate highlands, polar ice).
 * - Deep ocean bathymetry, specular solar glint, drifting cloud wisps & atmospheric Fresnel rim.
 * - Crisp vector country flags for Nepal (origin), Australia, New Zealand, UK, USA & Europe.
 * - Animated light-packet pulses along great-circle routes from Nepal.
 * - Any-direction yaw/pitch drag with inertia + hover pin inspection.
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
    let pointerX = -999;
    let pointerY = -999;
    let isVisible = true;
    let pulsePhase = 0;
    let hoveredHubId: FlagId | null = null;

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
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;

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

    function onPointerLeave() {
      pointerX = -999;
      pointerY = -999;
      hoveredHubId = null;
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerLeave);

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
          pulsePhase += 0.032;
          if (!isDragging) {
            // Pause auto-spin gently while inspecting a hovered country flag
            const autoSpin = hoveredHubId ? 0.0005 : 0.0026;
            rotY += autoSpin + velY;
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
            radius * 0.85,
            cx,
            cy,
            radius * 1.25
          );
          halo.addColorStop(0, "rgba(110, 190, 255, 0.36)");
          halo.addColorStop(0.55, "rgba(30, 115, 190, 0.14)");
          halo.addColorStop(1, "rgba(11, 31, 58, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
          ctx.fill();

          // 2. Realistic Deep-Ocean Sphere
          const oceanGrad = ctx.createRadialGradient(
            cx - radius * 0.38,
            cy - radius * 0.38,
            radius * 0.05,
            cx + radius * 0.18,
            cy + radius * 0.18,
            radius * 1.15
          );
          oceanGrad.addColorStop(0, "#2476C7");
          oceanGrad.addColorStop(0.35, "#114D8C");
          oceanGrad.addColorStop(0.72, "#0A2549");
          oceanGrad.addColorStop(1, "#040E1D");

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.clip();

          ctx.fillStyle = oceanGrad;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          // 3. Subtle Lat / Lon Graticule
          ctx.strokeStyle = "rgba(232, 241, 250, 0.07)";
          ctx.lineWidth = 0.7;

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

          // 4. Natural Terrain-Colored Continents with Coastal Shelf Glow
          const landGrad = ctx.createLinearGradient(
            cx - radius,
            cy - radius,
            cx + radius,
            cy + radius
          );
          landGrad.addColorStop(0, "#4F8F63");
          landGrad.addColorStop(0.55, "#3E7A56");
          landGrad.addColorStop(1, "#2A5844");

          for (const landmass of WORLD_LANDMASSES) {
            const { visible: isLandVisible, avgLat } = traceSphericalPolygon(
              ctx,
              landmass,
              rotY,
              tiltX,
              radius,
              cx,
              cy
            );
            if (!isLandVisible) continue;

            // Polar ice/snow tint for high-latitude landmasses
            if (avgLat > 63) {
              ctx.fillStyle = "rgba(226, 240, 252, 0.78)";
            } else {
              ctx.fillStyle = landGrad;
            }
            ctx.fill();

            // Subtle coastal shelf highlight
            ctx.strokeStyle =
              avgLat > 63
                ? "rgba(255, 255, 255, 0.6)"
                : "rgba(138, 208, 248, 0.55)";
            ctx.lineWidth = 1.05;
            ctx.stroke();
          }

          // 5. Subtle Drifting Cloud Wisps
          ctx.save();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
          ctx.lineCap = "round";
          for (let c = 0; c < 4; c++) {
            const cloudLon = ((c * 88 + pulsePhase * 12) % 360) - 180;
            const cloudLat = -28 + c * 22;
            const p1 = projectPoint(cloudLon, cloudLat, rotY, tiltX, radius, cx, cy);
            const p2 = projectPoint(cloudLon + 24, cloudLat + 4, rotY, tiltX, radius, cx, cy);
            if (p1.z > radius * 0.1 && p2.z > radius * 0.1) {
              ctx.lineWidth = 5 + (c % 2) * 3;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
          ctx.restore();

          // 6. Specular Sun Glint + Terminator Limb Shadow
          const spec = ctx.createRadialGradient(
            cx - radius * 0.4,
            cy - radius * 0.4,
            0,
            cx - radius * 0.4,
            cy - radius * 0.4,
            radius * 0.72
          );
          spec.addColorStop(0, "rgba(255, 255, 255, 0.2)");
          spec.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = spec;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          const shadow = ctx.createRadialGradient(
            cx - radius * 0.22,
            cy - radius * 0.22,
            radius * 0.45,
            cx,
            cy,
            radius
          );
          shadow.addColorStop(0, "rgba(4, 14, 29, 0)");
          shadow.addColorStop(0.75, "rgba(4, 14, 29, 0.18)");
          shadow.addColorStop(1, "rgba(2, 8, 18, 0.72)");
          ctx.fillStyle = shadow;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

          // Inner atmospheric rim
          ctx.strokeStyle = "rgba(186, 224, 255, 0.4)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cx, cy, radius - 1, 0, Math.PI * 2);
          ctx.stroke();

          ctx.restore();

          // 7. Project Hubs & Detect Pointer Hover
          const projectedHubs = DESTINATION_HUBS.map((hub) => {
            const p = projectPoint(hub.lon, hub.lat, rotY, tiltX, radius, cx, cy);
            return { hub, p };
          });

          let nextHovered: FlagId | null = null;
          if (!isDragging && pointerX >= 0 && pointerY >= 0) {
            let bestDist = 20;
            for (const { hub, p } of projectedHubs) {
              if (p.z < -radius * 0.05) continue;
              const d = Math.hypot(pointerX - p.x, pointerY - p.y);
              if (d < bestDist) {
                bestDist = d;
                nextHovered = hub.id;
              }
            }
          }
          hoveredHubId = nextHovered;

          // 8. Great-Circle Arcs + Animated Signal Packets from Nepal
          const originEntry = projectedHubs[0];
          const origin = originEntry.p;

          for (let i = 1; i < projectedHubs.length; i++) {
            const { hub, p } = projectedHubs[i];
            if (p.z < -radius * 0.05 || origin.z < -radius * 0.18) continue;

            const isHighlighted = hoveredHubId === hub.id;
            const depthAlpha = Math.max(
              0.35,
              Math.min(1, (p.z + radius * 0.25) / radius)
            );

            const ctrlX = (origin.x + p.x) / 2;
            const ctrlY = Math.min(origin.y, p.y) - 28;

            ctx.strokeStyle = isHighlighted
              ? "rgba(255, 221, 112, 0.92)"
              : `rgba(232, 241, 250, ${(0.45 * depthAlpha).toFixed(2)})`;
            ctx.lineWidth = isHighlighted ? 2 : 1.25;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(origin.x, origin.y);
            ctx.quadraticCurveTo(ctrlX, ctrlY, p.x, p.y);
            ctx.stroke();
            ctx.setLineDash([]);

            // Traveling light packet along arc
            const t = (pulsePhase * 0.28 + i * 0.21) % 1;
            const inv = 1 - t;
            const px = inv * inv * origin.x + 2 * inv * t * ctrlX + t * t * p.x;
            const py = inv * inv * origin.y + 2 * inv * t * ctrlY + t * t * p.y;

            ctx.fillStyle = isHighlighted ? "#FDE047" : "#93C5FD";
            ctx.beginPath();
            ctx.arc(px, py, isHighlighted ? 3.2 : 2.3, 0, Math.PI * 2);
            ctx.fill();
          }

          // 9. Depth-Sorted Country Flag Medallions + Labels
          const visibleHubs = projectedHubs
            .filter(({ p }) => p.z >= -radius * 0.05)
            .sort((a, b) => a.p.z - b.p.z);

          for (const { hub, p } of visibleHubs) {
            const depthAlpha = Math.max(
              0.42,
              Math.min(1, (p.z + radius * 0.25) / radius)
            );
            const isHovered = hoveredHubId === hub.id;
            const flagRadius = hub.isOrigin
              ? isHovered
                ? 11.5
                : 10
              : isHovered
                ? 11
                : 8.5;

            if (hub.isOrigin) {
              const pulseR = flagRadius + 3 + Math.sin(pulsePhase * 1.4) * 2.5;
              ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(p.x, p.y, pulseR, 0, Math.PI * 2);
              ctx.stroke();
            }

            drawFlagMedallion(ctx, hub.id, p.x, p.y, flagRadius, depthAlpha);

            // Crisp label next to flag
            const labelText = isHovered
              ? `${hub.label} · ${hub.subtitle}`
              : hub.label;
            ctx.font = isHovered
              ? "700 11px Inter, sans-serif"
              : "600 10.5px Inter, sans-serif";

            const lx = p.x + flagRadius + 5;
            const ly = p.y + 3.5;

            if (isHovered) {
              const textW = ctx.measureText(labelText).width;
              ctx.fillStyle = "rgba(11, 31, 58, 0.88)";
              ctx.beginPath();
              ctx.roundRect(lx - 4, p.y - 9, textW + 10, 18, 6);
              ctx.fill();
              ctx.strokeStyle = "rgba(147, 197, 253, 0.45)";
              ctx.lineWidth = 1;
              ctx.stroke();
            }

            ctx.fillStyle = isHovered
              ? "#FFFFFF"
              : `rgba(255, 255, 255, ${depthAlpha.toFixed(2)})`;
            ctx.fillText(labelText, lx, ly);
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
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div
        className={`flex h-68 w-68 flex-col items-center justify-center rounded-full border border-sq-white/25 bg-sq-white/5 text-center ${className}`}
      >
        <Globe2 className="h-16 w-16 text-sq-ice" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-sq-ice/80">
          Nepal · AU · NZ · UK · USA · Europe
        </p>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      data-cursor="Drag 3D"
      aria-label="Interactive 3D Earth globe with country flags — drag in any direction to rotate between Nepal, Australia, New Zealand, the UK, the USA, and Europe"
      className={`h-80 w-full max-w-[350px] cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
    />
  );
}
