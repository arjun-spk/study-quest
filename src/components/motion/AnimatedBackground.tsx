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
      <div className={`relative overflow-hidden bg-sq-navy ${className}`}>
        <div
          aria-hidden="true"
          className="sq-animated-gradient pointer-events-none absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(120deg, #0B1F3A 0%, #10325E 48%, #145DA0 100%)",
          }}
        />
        {/* Subtle arc line geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        >
          <path
            d="M-50 340 C 260 120, 620 420, 1250 110"
            stroke="#E8F1FA"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <path
            d="M-80 260 C 310 40, 740 320, 1280 50"
            stroke="#1E73BE"
            strokeWidth="1"
          />
          <circle cx="240" cy="180" r="3" fill="#E8F1FA" />
          <circle cx="640" cy="245" r="3.5" fill="#E8F1FA" />
          <circle cx="960" cy="155" r="3" fill="#E8F1FA" />
        </svg>
        <div
          aria-hidden="true"
          className="sq-pulse-soft pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-sq-cobalt/20 blur-3xl"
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
