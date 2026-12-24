import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedBackground, RevealOnScroll } from "@/components/motion";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  variant?: "navy" | "hero";
  children?: React.ReactNode;
}

/**
 * Reusable editorial hero for inner pages (Phase 3).
 * Keeps consistent typography, spacing, and Blue & White brand authority.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  variant = "navy",
  children,
}: PageHeroProps) {
  const isDark = variant === "navy";

  return (
    <AnimatedBackground
      variant={variant}
      className={`border-b py-14 sm:py-20 ${
        isDark ? "border-sq-white/10 text-sq-white" : "border-sq-ice text-sq-navy"
      }`}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol
              className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
                isDark ? "text-sq-ice/75" : "text-sq-navy/60"
              }`}
            >
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className={`transition-colors ${
                        isDark ? "hover:text-sq-white" : "hover:text-sq-royal"
                      }`}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isDark ? "text-sq-white" : "text-sq-navy"}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <RevealOnScroll variant="down">
          <p
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
              isDark
                ? "border border-sq-white/20 bg-sq-white/10 text-sq-ice"
                : "border border-sq-royal/15 bg-sq-white text-sq-royal shadow-xs"
            }`}
          >
            {eyebrow}
          </p>
        </RevealOnScroll>

        <RevealOnScroll variant="up" delay={0.08}>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.08]">
            {title}
          </h1>
        </RevealOnScroll>

        <RevealOnScroll variant="up" delay={0.14}>
          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
              isDark ? "text-sq-ice/85" : "text-sq-navy/75"
            }`}
          >
            {subtitle}
          </p>
        </RevealOnScroll>

        {children && (
          <RevealOnScroll variant="up" delay={0.2}>
            <div className="mt-7">{children}</div>
          </RevealOnScroll>
        )}
      </div>
    </AnimatedBackground>
  );
}
