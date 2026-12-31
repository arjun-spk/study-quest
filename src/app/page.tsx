import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  CalendarCheck,
  Camera,
  Compass,
  Map,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedBackground,
  AnimatedCard,
  GsapScrollReveal,
  RevealOnScroll,
  WinterNewYearOverlay,
} from "@/components/motion";
import { DestinationExplorer } from "@/components/home/DestinationExplorer";
import { EstimatorPreview } from "@/components/home/EstimatorPreview";
import { HeroGlobeVisual } from "@/components/home/HeroGlobeVisual";
import { StudyJourneyTimeline } from "@/components/home/StudyJourneyTimeline";
import { WhyChooseStudyQuest } from "@/components/home/WhyChooseStudyQuest";
import { GalleryArtwork } from "@/components/ui/GalleryArtwork";
import { CONSULTANCY_SERVICES } from "@/data/homepage";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SITE_CONFIG } from "@/lib/brand";

const SERVICE_ICONS = {
  map: Map,
  calculator: Calculator,
  book: BookOpen,
  calendar: CalendarCheck,
  users: Users,
  compass: Compass,
} as const;

const MARQUEE_CITIES = [
  "Sydney",
  "Melbourne",
  "Brisbane",
  "Perth",
  "Auckland",
  "Wellington",
  "Christchurch",
  "Dunedin",
  "London",
  "Manchester",
  "Birmingham",
  "Edinburgh",
  "New York",
  "Boston",
  "Chicago",
  "Austin",
  "Berlin",
  "Munich",
  "Paris",
  "Lyon",
  "Helsinki",
  "Tampere",
  "Dublin",
  "Cork",
] as const;

export default function HomePage() {
  const [featuredGallery, ...supportingGallery] = GALLERY_ITEMS.slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      {/* Winter & New Year Snowfall + Gliding Santa (Landing Page Only) */}
      <WinterNewYearOverlay />

      {/* Clean White Sticky Navbar with Official Study Quest Logo */}
      <Navbar />

      {/* Crisp South Korea Embassy Token Registration Notice Bar */}
      <div className="border-b border-amber-300/60 bg-gradient-to-r from-[#071529] via-[#12427A] to-[#071529] px-4 py-2 text-center text-xs font-medium text-sq-white">
        <Link
          href="/destinations/south-korea"
          className="inline-flex flex-wrap items-center justify-center gap-2 transition-opacity hover:opacity-90"
        >
          <span className="rounded-full bg-[#FDE047] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sq-navy">
            Korea Update
          </span>
          <span>
            Embassy Token Registration (Random Selection) opens{" "}
            <strong className="font-bold text-[#FDE047]">Jan 8–11, 2027</strong>{" "}
            for D-2 &amp; D-4 document verification.
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#9AC7F2] underline underline-offset-2">
            View details
            <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>

      <main id="main-content" className="flex-1">
        {/* SECTION 1 — High-Contrast Deep Navy Cinematic Hero */}
        <AnimatedBackground
          variant="navy"
          className="pb-14 pt-12 text-sq-white sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
        >
          {/* Extra subtle radial dot texture on the right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(#E8F1FA 0.9px, transparent 0.9px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse at 78% 42%, black 10%, transparent 65%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 78% 42%, black 10%, transparent 65%)",
            }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Hero Editorial Headline Column */}
              <div className="lg:col-span-7">
                <RevealOnScroll variant="down">
                  <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-sq-white/15 bg-sq-white/8 px-4 py-2 backdrop-blur-md">
                    <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-sq-white">
                      <span
                        className="sq-pulse-soft h-2 w-2 rounded-full bg-[#8CC3F5] ring-2 ring-[#8CC3F5]/30"
                        aria-hidden="true"
                      />
                      Guiding Students From Nepal to the World
                    </span>
                    <span className="hidden h-3 w-px bg-sq-white/25 sm:inline-block" aria-hidden="true" />
                    <span className="hidden text-[11px] font-medium text-sq-ice/75 sm:inline-block">
                      Study Quest · Chitwan
                    </span>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="up" delay={0.08}>
                  <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-sq-white sm:text-5xl lg:text-[64px] lg:leading-[1.05]">
                    Your Journey to{" "}
                    <span className="bg-gradient-to-r from-sq-white via-[#D8EBFF] to-[#7CC0FA] bg-clip-text text-transparent">
                      Global Education
                    </span>{" "}
                    Starts Here
                  </h1>
                </RevealOnScroll>

                <RevealOnScroll variant="up" delay={0.16}>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-sq-ice/85 sm:text-lg sm:leading-relaxed">
                    Explore international study destinations across Australia,
                    New Zealand, the United Kingdom, the United States, and
                    Europe — with clear guidance and living-cost planning in
                    local currency and NPR.
                  </p>
                </RevealOnScroll>

                <RevealOnScroll variant="up" delay={0.24}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Link
                      href="/destinations"
                      className="sq-sheen-hover group inline-flex items-center gap-2.5 rounded-xl bg-sq-white px-7 py-3.5 text-sm font-bold text-sq-navy shadow-[0_10px_30px_rgba(255,255,255,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sq-ice hover:shadow-[0_14px_34px_rgba(255,255,255,0.22)] active:translate-y-0 active:scale-[0.98]"
                    >
                      Explore Destinations
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/book-appointment"
                      className="sq-sheen-hover group inline-flex items-center gap-2.5 rounded-xl border border-sq-white/25 bg-sq-white/10 px-7 py-3.5 text-sm font-semibold text-sq-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sq-white/50 hover:bg-sq-white/18 active:translate-y-0 active:scale-[0.98]"
                    >
                      Book a Consultation
                      <ArrowUpRight className="h-4 w-4 opacity-75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </div>
                </RevealOnScroll>

                {/* Refined Office Location & Contact Strip */}
                <RevealOnScroll variant="fade" delay={0.32}>
                  <div className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sq-white/15 pt-6 text-xs text-sq-ice/85 sm:text-sm">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg py-1 transition-colors hover:text-sq-white"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sq-white/10 text-[#8CC3F5]">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-medium">{SITE_CONFIG.contact.address}</span>
                    </Link>
                    <span className="hidden h-4 w-px bg-sq-white/20 sm:inline-block" aria-hidden="true" />
                    <div className="inline-flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sq-white/10 text-[#8CC3F5]">
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                      <div className="flex flex-wrap items-center gap-2 font-mono font-medium">
                        <a
                          href="tel:056590772"
                          className="transition-colors hover:text-sq-white"
                        >
                          056-590772
                        </a>
                        <span className="text-sq-white/35">·</span>
                        <a
                          href="tel:9855013794"
                          className="transition-colors hover:text-sq-white"
                        >
                          9855013794
                        </a>
                        <span className="text-sq-white/35">·</span>
                        <a
                          href="tel:9855014531"
                          className="transition-colors hover:text-sq-white"
                        >
                          9855014531
                        </a>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              </div>

              {/* Right Interactive Destination Showcase Card */}
              <div className="lg:col-span-5">
                <RevealOnScroll variant="scale" delay={0.14}>
                  <HeroGlobeVisual />
                </RevealOnScroll>
              </div>
            </div>

            {/* Subtle Scroll Anchor */}
            <div className="mt-12 hidden justify-center lg:flex">
              <a
                href="#destinations"
                aria-label="Scroll to Study Destinations"
                className="inline-flex items-center gap-2 rounded-full border border-sq-white/15 bg-sq-white/5 px-4 py-1.5 text-xs font-medium text-sq-ice/75 transition-colors hover:border-sq-white/35 hover:text-sq-white"
              >
                <span>Scroll to explore</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </AnimatedBackground>

        {/* Smooth Global Cities Ticker Bar */}
        <section
          aria-label="Featured global study cities"
          className="overflow-hidden border-b border-sq-ice bg-sq-white py-4"
        >
          <div className="sq-marquee-track items-center gap-8 text-xs font-semibold uppercase tracking-[0.16em] text-sq-navy/55">
            {[...MARQUEE_CITIES, ...MARQUEE_CITIES].map((city, i) => (
              <span
                key={`${city}-${i}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{city}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-sq-cobalt/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        </section>

        {/* SECTION 2 — Asymmetric Editorial Bento Destination Explorer */}
        <DestinationExplorer />

        {/* SECTION 3 — Split Editorial Services Section */}
        <section className="border-y border-sq-ice bg-sq-mist py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Sticky Editorial Intro */}
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <RevealOnScroll variant="up">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                      Our Services
                    </p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                      Guidance Built Around Clarity &amp; Trust
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-sq-navy/75">
                      From comparing study destinations and living costs to
                      organizing your pre-consultation checklist, Study Quest
                      keeps every planning step transparent for students and
                      families in Chitwan and across Nepal.
                    </p>

                    <div className="mt-8">
                      <Link
                        href="/services"
                        className="group inline-flex items-center gap-2 rounded-xl bg-sq-navy px-5 py-3 text-sm font-semibold text-sq-white shadow-sm transition-colors hover:bg-sq-royal"
                      >
                        Explore All Services
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </RevealOnScroll>
                </div>
              </div>

              {/* Right Numbered Interactive Service Rows */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-sq-royal/12 border-y border-sq-royal/12">
                  {CONSULTANCY_SERVICES.map((service, idx) => {
                    const Icon = SERVICE_ICONS[service.icon];
                    return (
                      <RevealOnScroll key={service.id} variant="up" delay={idx * 0.04}>
                        <article className="group relative flex items-start gap-5 py-6 transition-all duration-300 hover:bg-sq-white hover:shadow-sq-card sm:rounded-2xl sm:px-5">
                          <span className="mt-0.5 hidden font-mono text-xs font-bold text-sq-royal/55 transition-colors group-hover:text-sq-royal sm:block">
                            0{idx + 1}
                          </span>
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sq-ice via-sq-white to-sq-mist text-sq-royal shadow-xs ring-1 ring-sq-royal/15 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:from-sq-royal group-hover:to-sq-cobalt group-hover:text-sq-white group-hover:shadow-md">
                            <Icon className="h-5 w-5" strokeWidth={1.9} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-3">
                              <h3 className="text-lg font-bold text-sq-navy transition-colors group-hover:text-sq-royal">
                                {service.title}
                              </h3>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-sq-navy/25 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sq-royal" />
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-sq-navy/70">
                              {service.description}
                            </p>
                          </div>
                        </article>
                      </RevealOnScroll>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — High-Contrast Student Living Cost Estimator Preview */}
        <section className="bg-sq-white py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GsapScrollReveal yOffset={24}>
              <EstimatorPreview />
            </GsapScrollReveal>
          </div>
        </section>

        {/* SECTION 4B — Why Choose Study Quest (Interactive 3D Globe + Pillars) */}
        <WhyChooseStudyQuest />

        {/* SECTION 5 — Editorial Study Journey Timeline */}
        <section className="border-y border-sq-ice bg-sq-mist py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    Consultation Journey
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                    Four Clear Steps from Idea to Plan
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-sq-navy/70">
                  No rushed promises or guesswork — just structured exploration
                  and honest consultation.
                </p>
              </div>
            </RevealOnScroll>

            <StudyJourneyTimeline />
          </div>
        </section>

        {/* SECTION 6 — Asymmetric Curated Gallery Collage */}
        <section className="bg-sq-white py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="flex flex-col justify-between gap-4 border-b border-sq-ice pb-8 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    <Camera className="h-3.5 w-3.5" />
                    Gallery
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                    Inside Study Quest
                  </h2>
                  <p className="mt-2 text-sm text-sq-navy/70 sm:text-base">
                    Highlights from education fairs, counselling sessions,
                    pre-departure seminars, campus life, and student departures.
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-sq-ice bg-sq-mist px-5 py-2.5 text-sm font-semibold text-sq-navy transition-colors hover:border-sq-royal/30 hover:bg-sq-ice hover:text-sq-royal"
                >
                  View Full Gallery
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </RevealOnScroll>

            <GsapScrollReveal yOffset={26}>
              <div className="mt-10 grid gap-5 lg:grid-cols-12">
                {/* Featured Large Frame */}
                <RevealOnScroll variant="scale" className="lg:col-span-6">
                  <AnimatedCard
                    maxTilt={3.5}
                    cursorLabel="View"
                    className="h-full rounded-[1.5rem]"
                  >
                    <Link
                      href="/gallery"
                      className="group relative block h-full min-h-[340px] overflow-hidden rounded-[1.5rem] border border-sq-ice shadow-sq-card transition-shadow duration-300 hover:shadow-sq-card-hover lg:min-h-[420px]"
                    >
                      <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                        <GalleryArtwork item={featuredGallery} />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sq-navy/90 via-sq-navy/45 to-transparent"
                      />
                      <span className="absolute left-5 top-5 rounded-full bg-sq-white/95 px-3 py-1 text-[11px] font-semibold text-sq-royal">
                        {featuredGallery.category}
                      </span>
                      <div className="absolute inset-x-6 bottom-6 text-sq-white">
                        <h3 className="text-xl font-bold sm:text-2xl">
                          {featuredGallery.title}
                        </h3>
                        <p className="mt-1 text-xs text-sq-ice/80">
                          {featuredGallery.dateLabel}
                        </p>
                      </div>
                    </Link>
                  </AnimatedCard>
                </RevealOnScroll>

                {/* Supporting Collage Frames */}
                <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
                  {supportingGallery.map((item, idx) => (
                    <RevealOnScroll
                      key={item.id}
                      variant="up"
                      delay={0.06 * (idx + 1)}
                      className={idx === 2 ? "sm:col-span-2" : ""}
                    >
                      <AnimatedCard
                        maxTilt={4}
                        cursorLabel="View"
                        className="rounded-[1.5rem]"
                      >
                        <Link
                          href="/gallery"
                          className="group relative block h-50 overflow-hidden rounded-[1.5rem] border border-sq-ice shadow-sq-card transition-shadow duration-300 hover:shadow-sq-card-hover lg:h-[200px]"
                        >
                          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                            <GalleryArtwork item={item} />
                          </div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-sq-navy/85 to-transparent"
                          />
                          <span className="absolute left-4 top-4 rounded-full bg-sq-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-sq-royal">
                            {item.category}
                          </span>
                          <div className="absolute inset-x-4 bottom-4 text-sq-white">
                            <h3 className="text-sm font-bold sm:text-base">
                              {item.title}
                            </h3>
                          </div>
                        </Link>
                      </AnimatedCard>
                    </RevealOnScroll>
                  ))}
                </div>
              </div>
            </GsapScrollReveal>
          </div>
        </section>

        {/* SECTION 7 — Study Quest Chitwan Nepal & Final Consultation CTA */}
        <section className="bg-sq-white pb-20 sm:pb-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GsapScrollReveal yOffset={20}>
              <AnimatedBackground
                variant="navy"
                className="rounded-[2rem] px-6 py-16 text-center text-sq-white shadow-2xl sm:px-14 sm:py-20"
              >
                <div className="relative mx-auto max-w-3xl">
                  <p className="inline-flex items-center gap-2 rounded-full border border-sq-white/15 bg-sq-white/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sq-ice/90">
                    <MapPin className="h-3.5 w-3.5 text-[#8CC3F5]" />
                    Study Quest · Chitwan, Nepal
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                    Ready to Plan Your International Study Journey?
                  </h2>
                  <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-sq-white/80">
                    Visit our Chitwan office at {SITE_CONFIG.contact.address} or
                    submit an online enquiry with your preferred destination and
                    consultation time. Submitting an enquiry does not
                    automatically confirm an appointment.
                  </p>

                  {/* Chitwan Office Quick Info Strip */}
                  <div className="mx-auto mt-8 grid max-w-2xl gap-3 rounded-2xl border border-sq-white/15 bg-sq-white/8 p-4 text-left backdrop-blur-xs sm:grid-cols-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-sq-ice/65">
                        Office Location
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-sq-white sm:text-sm">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-sq-ice/65">
                        Office Hours
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-sq-white sm:text-sm">
                        {SITE_CONFIG.contact.hours}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-sq-ice/65">
                        Direct Phones
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-sq-white">
                        <a href="tel:056590772" className="hover:underline">056-590772</a>
                        {" · "}
                        <a href="tel:9855013794" className="hover:underline">9855013794</a>
                        {" · "}
                        <a href="tel:9855014531" className="hover:underline">9855014531</a>
                      </p>
                    </div>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                    <Link
                      href="/book-appointment"
                      className="group inline-flex items-center gap-2 rounded-xl bg-sq-white px-7 py-3.5 text-sm font-semibold text-sq-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-sq-ice"
                    >
                      Book a Consultation
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-7 py-3.5 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                    >
                      Contact Study Quest
                    </Link>
                  </div>
                </div>
              </AnimatedBackground>
            </GsapScrollReveal>
          </div>
        </section>
      </main>

      {/* SECTION 8 — Deep Navy Footer */}
      <Footer />
    </div>
  );
}
