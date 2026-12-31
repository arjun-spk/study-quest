import type { ReactNode } from "react";

type BackgroundVariant = "hero" | "dots" | "navy" | "mesh";

interface AnimatedBackgroundProps {
  variant?: BackgroundVariant;
  className?: string;
  children?: ReactNode;
}

/**
 * Reusable Animated Background System (CSS + lightweight SVG only).
 * Supports slowly shifting blue gradients, subtle dotted world-map patterns,
 * soft light glows, and geometric arc lines.
 * Automatically disables motion when `prefers-reduced-motion: reduce`.
 */
export function AnimatedBackground({
  variant = "hero",
  className = "",
  children,
}: AnimatedBackgroundProps) {
  if (variant === "hero") {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        {/* Slowly shifting soft blue gradient base */}
        <div
          aria-hidden="true"
          className="sq-animated-gradient pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(125deg, #F4F8FC 0%, #E8F1FA 38%, #FFFFFF 68%, #E8F1FA 100%)",
          }}
        />
        {/* Subtle dotted geographic grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(#145DA0 0.85px, transparent 0.85px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at 74% 38%, black 12%, transparent 68%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 74% 38%, black 12%, transparent 68%)",
          }}
        />
        {/* Soft ambient light orbs */}
        <div
          aria-hidden="true"
          className="sq-float-slow pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sq-cobalt/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="sq-float-delayed pointer-events-none absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-sq-royal/8 blur-3xl"
        />
        {children}
      </div>
    );
  }

  if (variant === "navy") {
    return (
      <div className={`relative overflow-hidden bg-[#071529] ${className}`}>
        <div
          aria-hidden="true"
          className="sq-animated-gradient pointer-events-none absolute inset-0 opacity-95"
          style={{
            backgroundImage:
              "linear-gradient(128deg, #071529 0%, #0C284D 36%, #134D8A 72%, #1C69B3 100%)",
          }}
        />
        {/* Subtle world-map dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-22"
          style={{
            backgroundImage:
              "radial-gradient(#E8F1FA 0.95px, transparent 0.95px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(ellipse at 68% 45%, black 18%, transparent 74%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 68% 45%, black 18%, transparent 74%)",
          }}
        />
        {/* Flowing global connection arcs & glowing nodes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        >
          <path
            d="M-40 380 C 260 120, 620 420, 1250 100"
            stroke="#E8F1FA"
            strokeWidth="1.4"
            strokeDasharray="8 10"
            className="sq-dash-flow"
          />
          <path
            d="M-80 280 C 310 40, 740 340, 1280 50"
            stroke="#8CC3F5"
            strokeWidth="1.15"
            strokeDasharray="6 10"
            className="sq-dash-flow"
          />
          <path
            d="M120 440 C 420 220, 820 140, 1140 280"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="sq-dash-flow"
          />
          <circle cx="240" cy="195" r="3.5" fill="#E8F1FA" />
          <circle cx="240" cy="195" r="10" stroke="#8CC3F5" strokeOpacity="0.45" className="sq-pulse-soft" />
          <circle cx="640" cy="255" r="4" fill="#FDE047" />
          <circle cx="640" cy="255" r="11" stroke="#F59E0B" strokeOpacity="0.45" className="sq-pulse-soft" />
          <circle cx="960" cy="165" r="3.5" fill="#E8F1FA" />
          <circle cx="960" cy="165" r="10" stroke="#8CC3F5" strokeOpacity="0.45" className="sq-pulse-soft" />
        </svg>
        <div
          aria-hidden="true"
          className="sq-orb-drift pointer-events-none absolute -right-16 -top-16 h-96 w-96 rounded-full bg-[#3A95E8]/28 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="sq-float-slow pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-sq-cobalt/25 blur-3xl"
        />
        {children}
      </div>
    );
  }

  if (variant === "dots") {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(#145DA0 0.75px, transparent 0.75px)",
            backgroundSize: "30px 30px",
          }}
        />
        {children}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-sq-mist ${className}`}>
      <div
        aria-hidden="true"
        className="sq-animated-gradient pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #FFFFFF 0%, #F4F8FC 50%, #E8F1FA 100%)",
        }}
      />
      {children}
    </div>
  );
}
