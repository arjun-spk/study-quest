import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import {
  AnimatedCard,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { DestinationArtwork } from "@/components/ui/DestinationArtwork";
import { DESTINATION_STUDY_BASELINES } from "@/data/estimator";
import { formatCurrencyCodeAmount } from "@/lib/estimator/calculate";
import { DESTINATIONS } from "@/lib/brand";

/**
 * Balanced Editorial Bento Destination Explorer (6 Destinations with Real Photography)
 * Top Row: Australia (6 cols) + New Zealand (6 cols)
 * Bottom Row: United Kingdom (3 cols) + United States (3 cols) + South Korea (3 cols) + Europe (3 cols)
 */
export function DestinationExplorer() {
  const layoutClasses: Record<string, string> = {
    australia: "lg:col-span-6 min-h-[340px] lg:min-h-[390px]",
    "new-zealand": "lg:col-span-6 min-h-[340px] lg:min-h-[390px]",
    "united-kingdom": "lg:col-span-6 xl:col-span-3 min-h-[330px] lg:min-h-[360px]",
    "united-states": "lg:col-span-6 xl:col-span-3 min-h-[330px] lg:min-h-[360px]",
    "south-korea": "lg:col-span-6 xl:col-span-3 min-h-[330px] lg:min-h-[360px]",
    europe: "lg:col-span-6 xl:col-span-3 min-h-[330px] lg:min-h-[360px]",
  };

  return (
    <section id="destinations" className="bg-sq-white py-20 sm:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll variant="up">
          <div className="flex flex-col justify-between gap-5 border-b border-sq-ice pb-8 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                <Globe2 className="h-3.5 w-3.5" />
                6 Global Destinations
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Choose Where Your Next Chapter Begins
              </h2>
            </div>
            <Link
              href="/destinations"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-sq-ice bg-sq-mist px-5 py-2.5 text-sm font-semibold text-sq-navy transition-colors hover:border-sq-royal/30 hover:bg-sq-ice hover:text-sq-royal"
            >
              Compare All Destinations
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </RevealOnScroll>

        <StaggerContainer className="mt-10 grid gap-6 lg:grid-cols-12">
          {DESTINATIONS.map((dest) => {
            const isWide = dest.slug === "australia" || dest.slug === "new-zealand";
            const baseline = DESTINATION_STUDY_BASELINES[dest.slug];
            return (
              <StaggerItem
                key={dest.slug}
                className={layoutClasses[dest.slug] ?? "lg:col-span-4 min-h-[340px]"}
              >
                <AnimatedCard
                  maxTilt={4.5}
                  cursorLabel="Explore"
                  className="h-full rounded-[1.5rem]"
                >
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="group relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[1.5rem] border border-sq-white/15 bg-sq-navy shadow-sq-card transition-all duration-300 hover:border-sq-cobalt/60 hover:shadow-sq-card-hover"
                  >
                    {/* Real Destination Photograph with Smooth Hover Zoom */}
                    <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                      <DestinationArtwork
                        slug={dest.slug}
                        sizes={
                          isWide
                            ? "(max-width: 1024px) 100vw, 55vw"
                            : "(max-width: 1024px) 100vw, 33vw"
                        }
                      />
                    </div>

                    {/* Soft editorial gradient scrim keeping photos bright and legible */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/94 via-[#0B1F3A]/32 to-transparent transition-opacity duration-300 group-hover:from-[#0B1F3A]"
                    />

                    {/* Top Meta Badges */}
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sq-white/95 px-3 py-1 font-mono text-[11px] font-bold text-sq-navy shadow-xs">
                          {dest.code}
                        </span>
                        {dest.notice && (
                          <span className="rounded-full bg-[#FDE047] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-sq-navy shadow-xs">
                            {dest.notice}
                          </span>
                        )}
                        {dest.isRegional && (
                          <span className="rounded-full bg-sq-cobalt px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-sq-white shadow-xs">
                            4 Countries
                          </span>
                        )}
                        {baseline.annualTuitionLocal !== null && (
                          <span className="hidden rounded-full border border-sq-white/25 bg-sq-navy/65 px-2.5 py-1 font-mono text-[10px] font-semibold text-sq-ice backdrop-blur-xs sm:inline-block">
                            Est. Tuition {formatCurrencyCodeAmount(baseline.annualTuitionLocal, baseline.currency)}
                          </span>
                        )}
                      </div>
                      <span className="rounded-full border border-sq-white/25 bg-sq-navy/55 px-3 py-1 font-mono text-[11px] font-semibold text-sq-ice backdrop-blur-xs">
                        {dest.currencies.join(" / ")}
                      </span>
                    </div>

                    {/* Editorial Foreground Copy */}
                    <div className="relative p-6 sm:p-7">
                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-sq-ice/90">
                        {dest.isRegional ? (
                          <Globe2 className="h-3.5 w-3.5 text-sq-ice" />
                        ) : (
                          <MapPin className="h-3.5 w-3.5 text-sq-ice" />
                        )}
                        {dest.tagline}
                      </p>
                      <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-sq-white sm:text-[28px]">
                        {dest.name}
                      </h3>
                      {isWide && (
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-sq-white/85">
                          {dest.summary}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-sq-white/20 pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {dest.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-sq-white/15 bg-sq-white/12 px-2 py-0.5 text-[11px] font-medium text-sq-white backdrop-blur-xs"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-sq-white">
                          Explore
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </AnimatedCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
