import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Globe2, MapPin } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedCard,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { DestinationUniversitiesShowcase } from "@/components/destinations/DestinationUniversitiesShowcase";
import { PageHero } from "@/components/shared/PageHero";
import { DestinationArtwork } from "@/components/ui/DestinationArtwork";
import { DESTINATION_STUDY_BASELINES } from "@/data/estimator";
import { formatCurrencyCodeAmount } from "@/lib/estimator/calculate";
import { DESTINATIONS } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Study Destinations",
  description:
    "Compare Study Quest's six international study destinations: Australia, New Zealand, the United Kingdom, the United States, South Korea (Registration Opens Jan 8), and Europe.",
};

export default function DestinationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="6 Study Destinations"
          title="Compare Six Global Study Pathways"
          subtitle="Explore Australia, New Zealand, the United Kingdom, the United States, South Korea (Registration Opens Jan 8), and Europe — with verified university lists popular among Nepali students."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Study Destinations" },
          ]}
        >
          <Link
            href="/cost-estimator"
            className="inline-flex items-center gap-2 rounded-xl bg-sq-white px-5 py-2.5 text-sm font-semibold text-sq-navy shadow-sm transition-colors hover:bg-sq-ice"
          >
            <Calculator className="h-4 w-4 text-sq-royal" />
            Open Cost Estimator
          </Link>
        </PageHero>

        {/* Destination Cards Grid */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {DESTINATIONS.map((dest) => {
                const baseline = DESTINATION_STUDY_BASELINES[dest.slug];
                return (
                <StaggerItem key={dest.slug}>
                  <AnimatedCard
                    maxTilt={3.5}
                    spotlight={false}
                    cursorLabel="Explore"
                    className="h-full rounded-2xl"
                  >
                    <Link
                      href={`/destinations/${dest.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-sq-white [box-shadow:0_1px_2px_rgba(11,31,58,0.06),0_6px_16px_rgba(11,31,58,0.05)] transition-all duration-300 ease-out hover:border-sq-royal/40 hover:[box-shadow:0_12px_28px_rgba(11,31,58,0.12),0_4px_10px_rgba(20,93,160,0.08)]"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <DestinationArtwork slug={dest.slug} />
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sq-navy/88 via-sq-navy/25 to-transparent"
                        />
                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-sq-white/95 px-3 py-1 font-mono text-[11px] font-bold text-sq-navy">
                              {dest.code}
                            </span>
                            {dest.notice && (
                              <span className="rounded-full bg-[#FDE047] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-sq-navy shadow-xs">
                                {dest.notice}
                              </span>
                            )}
                            {baseline.annualTuitionLocal !== null && (
                              <span className="rounded-full bg-sq-navy/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-sq-ice backdrop-blur-xs">
                                Est. {formatCurrencyCodeAmount(baseline.annualTuitionLocal, baseline.currency)}/yr
                              </span>
                            )}
                          </div>
                          <span className="rounded-full bg-sq-navy/75 px-3 py-1 font-mono text-[11px] font-semibold text-sq-ice backdrop-blur-xs">
                            {dest.currencies.join(" / ")}
                          </span>
                        </div>
                        <div className="absolute inset-x-5 bottom-4 text-sq-white">
                          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-sq-ice/90">
                            {dest.isRegional ? (
                              <Globe2 className="h-3.5 w-3.5" />
                            ) : (
                              <MapPin className="h-3.5 w-3.5" />
                            )}
                            {dest.regionLabel}
                          </p>
                          <h2 className="text-2xl font-bold">{dest.name}</h2>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-sm leading-relaxed text-sq-navy/75">
                          {dest.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {dest.highlights.map((item) => (
                            <span
                              key={item}
                              className="rounded-md bg-sq-mist px-2.5 py-1 text-xs font-medium text-sq-navy/80"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sq-royal">
                          Open {dest.name} Guide
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </AnimatedCard>
                </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* Animated Universities & Colleges Showcase Across All 5 Destinations */}
        <DestinationUniversitiesShowcase />

        {/* Comparison Table */}
        <section className="border-t border-sq-ice bg-sq-mist py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <h2 className="text-2xl font-bold tracking-tight text-sq-navy sm:text-3xl">
                Quick Destination Comparison
              </h2>
              <p className="mt-2 text-sm text-sq-navy/70">
                Overview of active regions, currency codes, and featured cities
                supported in the Study Quest platform.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delay={0.08}>
              <div className="mt-6 overflow-x-auto rounded-2xl border border-sq-ice bg-sq-white shadow-sq-card">
                <table className="w-full text-left text-sm">
                  <thead className="bg-sq-navy text-sq-white">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Destination</th>
                      <th className="px-5 py-3.5 font-semibold">Type</th>
                      <th className="px-5 py-3.5 font-semibold">Currency</th>
                      <th className="px-5 py-3.5 font-semibold">
                        Cities / Countries
                      </th>
                      <th className="px-5 py-3.5 font-semibold">Guide</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sq-ice">
                    {DESTINATIONS.map((dest, idx) => (
                      <tr
                        key={dest.slug}
                        className={idx % 2 === 1 ? "bg-sq-mist/60" : "bg-sq-white"}
                      >
                        <td className="px-5 py-4 font-bold text-sq-navy">
                          {dest.name}
                        </td>
                        <td className="px-5 py-4 text-sq-navy/75">
                          {dest.isRegional ? "Regional" : "Country"}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs font-bold text-sq-royal">
                          {dest.currencies.join(", ")}
                        </td>
                        <td className="px-5 py-4 text-sq-navy/75">
                          {dest.highlights.join(", ")}
                        </td>
                        <td className="px-5 py-4">
                          <Link
                            href={`/destinations/${dest.slug}`}
                            className="inline-flex items-center gap-1 font-semibold text-sq-royal hover:text-sq-cobalt"
                          >
                            View
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
