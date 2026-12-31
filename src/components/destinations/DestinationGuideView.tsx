import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Info,
  MapPin,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedBackground,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { DestinationUniversitiesShowcase } from "@/components/destinations/DestinationUniversitiesShowcase";
import { DestinationArtwork } from "@/components/ui/DestinationArtwork";
import {
  DESTINATION_GUIDE_LIST,
  type DestinationGuide,
} from "@/data/destinations";

interface DestinationGuideViewProps {
  guide: DestinationGuide;
}

/**
 * Reusable Cinematic Destination Guide Template (Phase 3).
 * Used for Australia, New Zealand, United Kingdom, United States, and Europe.
 */
export function DestinationGuideView({ guide }: DestinationGuideViewProps) {
  const otherDestinations = DESTINATION_GUIDE_LIST.filter(
    (d) => d.slug !== guide.slug
  );

  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        {/* Cinematic Real-Photo Destination Hero */}
        <section className="relative overflow-hidden bg-sq-navy text-sq-white">
          <div className="absolute inset-0">
            <DestinationArtwork
              slug={guide.slug}
              priority
              sizes="100vw"
              className="opacity-70"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061224]/95 via-[#0B1F3A]/80 to-[#0B1F3A]/45"
          />

          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-22 sm:pt-16 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-sq-ice/80">
                <li>
                  <Link href="/" className="hover:text-sq-white">
                    Home
                  </Link>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  <Link href="/destinations" className="hover:text-sq-white">
                    Destinations
                  </Link>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  <span className="text-sq-white">{guide.name}</span>
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <RevealOnScroll variant="down">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sq-white px-3 py-1 font-mono text-[11px] font-bold text-sq-navy">
                    {guide.code}
                  </span>
                  <span className="rounded-full border border-sq-white/25 bg-sq-white/10 px-3 py-1 text-xs font-semibold text-sq-ice backdrop-blur-xs">
                    {guide.regionLabel}
                  </span>
                  <span className="rounded-full border border-sq-white/25 bg-sq-navy/50 px-3 py-1 font-mono text-xs font-semibold text-sq-ice backdrop-blur-xs">
                    {guide.currencyLabel}
                  </span>
                  {guide.notice && (
                    <span className="rounded-full bg-[#FDE047] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-sq-navy shadow-xs">
                      {guide.notice}
                    </span>
                  )}
                </div>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={0.08}>
                <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {guide.heroTitle}
                </h1>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={0.14}>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-sq-ice/90 sm:text-lg">
                  {guide.heroSubtitle}
                </p>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/cost-estimator"
                    className="group inline-flex items-center gap-2 rounded-xl bg-sq-white px-5 py-3 text-sm font-semibold text-sq-navy shadow-md transition-all hover:bg-sq-ice"
                  >
                    <Calculator className="h-4 w-4 text-sq-royal" />
                    Estimate Living Costs
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-xl border border-sq-white/30 bg-sq-white/10 px-5 py-3 text-sm font-semibold text-sq-white backdrop-blur-xs transition-colors hover:bg-sq-white/20"
                  >
                    Book a Consultation
                  </Link>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* Quick Study Facts Strip */}
        <section className="border-b border-sq-ice bg-sq-mist py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guide.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-sq-ice bg-sq-white px-5 py-4 shadow-xs"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-sq-royal">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-sq-navy">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Overview & Study Highlights */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <RevealOnScroll variant="up">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    Destination Overview
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-navy">
                    Why Students Explore {guide.name}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-sq-navy/75">
                    {guide.overview}
                  </p>

                  <div className="mt-6 rounded-2xl border border-sq-ice bg-sq-mist p-5">
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-sq-royal">
                      <Info className="h-4 w-4" />
                      Study Quest Planning Notes
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm text-sq-navy/80">
                      {guide.guidanceNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealOnScroll>
              </div>

              <div className="lg:col-span-7">
                <StaggerContainer className="grid gap-5 sm:grid-cols-2">
                  {guide.studyHighlights.map((highlight) => (
                    <StaggerItem key={highlight.title}>
                      <article className="h-full rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-shadow hover:shadow-sq-card-hover">
                        <span className="inline-flex h-2 w-8 rounded-full bg-gradient-to-r from-sq-royal to-sq-cobalt" />
                        <h3 className="mt-4 text-lg font-bold text-sq-navy">
                          {highlight.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                          {highlight.detail}
                        </p>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </div>
        </section>

        {/* Europe Regional Country Breakdown (Only for Europe) */}
        {guide.europeCountries && guide.europeCountries.length > 0 && (
          <section className="border-y border-sq-ice bg-sq-mist py-16 sm:py-22">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <RevealOnScroll variant="up">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    <Globe2 className="h-3.5 w-3.5" />
                    Regional Hierarchy
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                    Four Initial European Countries
                  </h2>
                  <p className="mt-3 text-base text-sq-navy/75">
                    In the Student Living Cost Estimator, selecting
                    Europe prompts country selection first, followed by cities
                    inside that country using the country&apos;s own currency.
                  </p>
                </div>
              </RevealOnScroll>

              <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
                {guide.europeCountries.map((country) => (
                  <StaggerItem key={country.name}>
                    <article className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-sq-navy">
                          {country.name}
                        </h3>
                        <span className="rounded-full bg-sq-ice px-3 py-1 font-mono text-xs font-bold text-sq-royal">
                          {country.currency}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-sq-cobalt">
                        {country.studyFocus}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-sq-navy/75">
                        {country.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-sq-ice pt-4">
                        {country.cities.map((city) => (
                          <span
                            key={city}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-sq-mist px-3 py-1 text-xs font-semibold text-sq-navy"
                          >
                            <MapPin className="h-3 w-3 text-sq-royal" />
                            {city}
                          </span>
                        ))}
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        )}

        {/* Featured Cities Section */}
        <section
          className={`py-16 sm:py-22 ${
            guide.europeCountries ? "bg-sq-white" : "border-y border-sq-ice bg-sq-mist"
          }`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    Estimator Cities
                  </p>
                  <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy">
                    Featured Cities in {guide.name}
                  </h2>
                </div>
                <Link
                  href="/cost-estimator"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sq-royal hover:text-sq-cobalt"
                >
                  Open Cost Estimator
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </RevealOnScroll>

            <StaggerContainer className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {guide.cities.map((city) => (
                <StaggerItem key={city.name}>
                  <div className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-5 shadow-sq-card">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-base font-bold text-sq-navy">
                        <MapPin className="h-4 w-4 text-sq-royal" />
                        {city.name}
                      </span>
                      <span className="rounded bg-sq-ice px-2 py-0.5 font-mono text-[10px] font-bold text-sq-royal">
                        {city.currency}
                      </span>
                    </div>
                    {city.country && (
                      <p className="mt-1 text-xs font-semibold text-sq-cobalt">
                        {city.country}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-sq-navy/70">
                      {city.note}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* Featured Famous Universities & Colleges */}
        <DestinationUniversitiesShowcase
          destinationSlug={guide.slug}
          destinationName={guide.name}
        />

        {/* Explore Other Destinations Switcher */}
        <section className="bg-sq-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <h2 className="text-2xl font-bold tracking-tight text-sq-navy">
                Explore Other Destinations
              </h2>
            </RevealOnScroll>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherDestinations.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-sq-ice bg-sq-mist p-4 transition-all hover:border-sq-royal/30 hover:bg-sq-white hover:shadow-sq-card"
                >
                  <div>
                    <p className="text-xs font-mono font-bold text-sq-royal">
                      {dest.code} · {dest.currencyLabel.split(" ")[0]}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-sq-navy group-hover:text-sq-royal">
                      {dest.name}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-sq-royal transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-sq-white pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedBackground
              variant="navy"
              className="rounded-3xl px-6 py-12 text-center text-sq-white sm:px-12 sm:py-14"
            >
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Planning to Study in {guide.name}?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-sq-ice/85 sm:text-base">
                  Speak with Study Quest in Chitwan or submit an online enquiry
                  to discuss study pathways and living-cost expectations.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-xl bg-sq-white px-6 py-3 text-sm font-semibold text-sq-navy hover:bg-sq-ice"
                  >
                    Book a Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3 text-sm font-semibold text-sq-white hover:bg-sq-white/20"
                  >
                    Contact Office
                  </Link>
                </div>
              </div>
            </AnimatedBackground>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
