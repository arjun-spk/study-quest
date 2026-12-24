import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "footer" | "loader";
  className?: string;
}

/**
 * Official Study Quest Logo Component (SRS v2.0, Section 2 — Logo Placement Rules)
 * Uses the official asset at `/public/images/logo.png`.
 * - Header / light surfaces: placed directly on pure white (#FFFFFF).
 * - Deep navy footer (#0B1F3A): wrapped inside a crisp white rounded container for full legibility.
 */
export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const sizes = {
    light: "h-11 w-[86px] sm:h-12 sm:w-[96px]",
    footer: "h-12 w-[96px]",
    loader: "h-20 w-[160px]",
  } as const;

  const image = (
    <div className={`relative overflow-hidden ${sizes[variant]}`}>
      <Image
        src="/images/logo.png"
        alt="Study Quest Nepal"
        fill
        priority={variant === "light" || variant === "loader"}
        sizes={variant === "loader" ? "160px" : "96px"}
        className="scale-[1.08] object-cover object-center"
      />
    </div>
  );

  if (variant === "footer") {
    return (
      <div
        className={`inline-flex items-center rounded-xl bg-sq-white px-4 py-2 shadow-sm ${className}`}
      >
        {image}
      </div>
    );
  }

  return <div className={`inline-flex items-center ${className}`}>{image}</div>;
}
