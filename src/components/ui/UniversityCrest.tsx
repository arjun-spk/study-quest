"use client";

import type { CrestMotif } from "@/data/destinations";

interface UniversityCrestProps {
  shortCode: string;
  primaryColor: string;
  accentColor: string;
  motif: CrestMotif;
  className?: string;
}

/**
 * Crisp heraldic vector university/college crest emblem.
 * Scales smoothly on retina displays and subtly elevates on card hover.
 */
export function UniversityCrest({
  shortCode,
  primaryColor,
  accentColor,
  motif,
  className = "h-14 w-14",
}: UniversityCrestProps) {
  const fontSize =
    shortCode.length >= 8
      ? "7"
      : shortCode.length >= 6
        ? "8"
        : shortCode.length === 5
          ? "9"
          : shortCode.length === 4
            ? "10.5"
            : "12";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105 ${className}`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="relative h-full w-full drop-shadow-xs"
      >
        <path
          d="M12 12 C12 9.5 14 8 16.5 8 H47.5 C50 8 52 9.5 52 12 V30 C52 43.5 41.5 52.5 32 56.5 C22.5 52.5 12 43.5 12 30 V12 Z"
          fill={primaryColor}
          stroke={accentColor}
          strokeWidth="2.2"
        />
        <path
          d="M16 14 H48 V30 C48 40.5 39.8 48 32 51.5 C24.2 48 16 40.5 16 30 V14 Z"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />

        {motif === "crown" && (
          <path d="M23 22 L26 16 L32 20 L38 16 L41 22 H23 Z" fill={accentColor} />
        )}
        {motif === "star" && (
          <path
            d="M32 14 L34.2 18.8 L39.4 19.4 L35.5 22.9 L36.6 28 L32 25.4 L27.4 28 L28.5 22.9 L24.6 19.4 L29.8 18.8 Z"
            fill={accentColor}
          />
        )}
        {motif === "pillars" && (
          <g fill={accentColor}>
            <rect x="23" y="16" width="18" height="2" rx="1" />
            <rect x="25" y="19" width="2.5" height="7" rx="0.8" />
            <rect x="30.75" y="19" width="2.5" height="7" rx="0.8" />
            <rect x="36.5" y="19" width="2.5" height="7" rx="0.8" />
          </g>
        )}
        {motif === "laurel" && (
          <g stroke={accentColor} strokeWidth="1.8" strokeLinecap="round">
            <path d="M23 24 C22 19 25 16 29 15" />
            <path d="M41 24 C42 19 39 16 35 15" />
            <circle cx="32" cy="18" r="2.2" fill={accentColor} stroke="none" />
          </g>
        )}
        {motif === "compass" && (
          <g stroke={accentColor} strokeWidth="1.6">
            <circle cx="32" cy="20" r="5" />
            <path d="M32 13 V27 M25 20 H39" strokeLinecap="round" />
          </g>
        )}
        {motif === "shield" && (
          <path
            d="M25 16 H39 V21 C39 24.5 35.8 27 32 28 C28.2 27 25 24.5 25 21 V16 Z"
            fill={accentColor}
            fillOpacity="0.9"
          />
        )}

        <text
          x="32"
          y="40.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize={fontSize}
          fontWeight="800"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="0.02em"
        >
          {shortCode}
        </text>
      </svg>
    </div>
  );
}
