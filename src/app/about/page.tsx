import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Compass,
  Globe2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedBackground,
  AnimatedCard,
  AnimatedCounter,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { InteractiveGlobeCanvas } from "@/components/home/InteractiveGlobeCanvas";
import { PageHero } from "@/components/shared/PageHero";
import { SITE_CONFIG } from "@/lib/brand";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Study Quest (Chitwan, Bharatpur-1, Sahid Chowk), our mission, values, and commitment to clear international education guidance.",
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Transparency First",
    description:
      "Clear destination comparisons, honest planning notes, and realistic living-cost awareness without exaggerated promises.",
  },
  {
    icon: Target,
    title: "Student-Centered Guidance",
    description:
      "Every consultation starts with understanding the student's academic goals, preferred destination, and family budget.",
  },
  {
    icon: Globe2,
    title: "Global Perspective",
    description:
      "Dedicated guidance spanning five international study destinations: Australia, New Zealand, the UK, the USA, and Europe.",
  },
  {
    icon: Users,
    title: "Local Accessibility",
    description:
      "Serving students and families directly from Chitwan, Bharatpur-1, Sahid Chowk alongside convenient online enquiries.",
  },
] as const;

const PLATFORM_METRICS = [
  { value: 5, label: "Global Destinations", note: "AU · NZ · UK · USA · Europe" },
  { value: 24, label: "Estimator Cities", note: "Including 4 European countries" },
  { value: 6, label: "Expense Categories", note: "Local currency & NPR" },
] as const;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="About Study Quest"
          title="Guiding Nepalese Students Toward Informed Global Choices"
          subtitle="Study Quest is an educational consultancy based in Chitwan, Nepal, focused on helping prospective students explore international study destinations, understand living expenses, and plan consultations with confidence."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />

        {/* Mission & Interactive 3D Earth Showcase */}
        <section className="py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <RevealOnScroll variant="up">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                    <Compass className="h-3.5 w-3.5" />
                    Organizational Overview
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                    Built to Simplify Study-Abroad Planning
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-sq-navy/75">
                    Students preparing to study abroad often face scattered
                    information on destinations, cities, accommodation, food,
                    transportation, and day-to-day living expenses. Study Quest
                    brings destination guidance, student resources, living-cost
                    planning, and consultation enquiries together in one clear,
                    dependable platform.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-sq-navy/75">
                    From our office at{" "}
                    <strong className="font-semibold text-sq-navy">
                      {SITE_CONFIG.contact.address}
                    </strong>
                    , we support students exploring Australia, New Zealand, the
                    United Kingdom, the United States, and Europe (Germany,
                    France, Finland, and Ireland).
                  </p>

                  {/* Animated Counters */}
                  <div className="mt-8 grid grid-cols-3 gap-4 border-y border-sq-ice py-5">
                    {PLATFORM_METRICS.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-2xl font-bold text-sq-royal sm:text-3xl">
                          <AnimatedCounter value={m.value} />
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-sq-navy">
                          {m.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-sq-navy/55">
                          {m.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/destinations"
                      className="group inline-flex items-center gap-2 rounded-xl bg-sq-royal px-5 py-3 text-sm font-semibold text-sq-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sq-cobalt"
                    >
                      Explore Destinations
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/cost-estimator"
                      className="inline-flex items-center gap-2 rounded-xl border border-sq-ice bg-sq-mist px-5 py-3 text-sm font-semibold text-sq-navy transition-colors hover:bg-sq-ice"
                    >
                      <Calculator className="h-4 w-4 text-sq-royal" />
                      Living Cost Estimator
                    </Link>
                  </div>
                </RevealOnScroll>
              </div>

              {/* Right 3D Interactive Earth & Mission Card */}
              <div className="lg:col-span-6">
                <RevealOnScroll variant="scale">
                  <AnimatedCard
                    maxTilt={3.5}
                    className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B1F3A] via-[#12427A] to-[#145DA0] p-7 text-sq-white shadow-2xl sm:p-9"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sq-cobalt/25 blur-3xl"
                    />
                    <div className="relative flex flex-col items-center text-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sq-white/20 bg-sq-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sq-ice">
                        <Sparkles className="h-3 w-3 text-[#8CC3F5]" />
                        Interactive 3D Earth · Drag Any Direction
                      </span>

                      <div className="mt-2 w-full flex justify-center">
                        <InteractiveGlobeCanvas className="h-72 max-w-[300px]" />
                      </div>

                      <div className="mt-2 w-full rounded-2xl border border-sq-white/15 bg-sq-white/8 p-5 text-left backdrop-blur-xs">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8CC3F5]">
                          Our Mission
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-sq-white">
                          Clarity Before Commitment
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-sq-ice/80">
                          To empower prospective international students and
                          their families with centralized, honest destination
                          guidance and transparent living-cost awareness.
                        </p>
                      </div>
                    </div>
                  </AnimatedCard>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values with 3D Tilt Cards */}
        <section className="border-y border-sq-ice bg-sq-mist py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                  What Guides Us
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                  Core Consultancy Values
                </h2>
              </div>
            </RevealOnScroll>

            <StaggerContainer className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <StaggerItem key={val.title}>
                    <AnimatedCard
                      maxTilt={5}
                      className="group relative flex h-full flex-col justify-between rounded-2xl bg-sq-white px-6 pb-6 pt-10 [--sq-uiverse-shadow:0_1px_2px_0_rgba(11,31,58,0.14),0_4px_14px_2px_rgba(20,93,160,0.1)] [box-shadow:var(--sq-uiverse-shadow)] transition-shadow duration-300 hover:[--sq-uiverse-shadow:0_6px_16px_0_rgba(11,31,58,0.16),0_12px_28px_4px_rgba(20,93,160,0.16)]"
                    >
                      <span className="relative mx-auto -mt-17 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sq-ice bg-gradient-to-br from-sq-navy to-sq-royal text-sq-white shadow-[0_8px_20px_rgba(11,31,58,0.18)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                        <Icon className="h-6 w-6" strokeWidth={1.9} />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-sq-navy transition-colors group-hover:text-sq-royal">
                          {val.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                          {val.description}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-sq-ice pt-3.5">
                        <span className="text-[11px] font-semibold text-sq-navy/55">
                          Study Quest
                        </span>
                        <span className="rounded-md bg-sq-ice px-2.5 py-0.5 font-mono text-[11px] font-bold text-sq-royal transition-colors group-hover:bg-sq-navy group-hover:text-sq-white">
                          0{idx + 1}
                        </span>
                      </div>
                    </AnimatedCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedBackground
              variant="navy"
              className="rounded-3xl px-6 py-12 text-center text-sq-white sm:px-12 sm:py-16"
            >
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Speak Directly With the Study Quest Team
                </h2>
                <p className="mt-3 text-sm text-sq-ice/85 sm:text-base">
                  Visit us at {SITE_CONFIG.contact.address} or submit a
                  consultation enquiry online.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 rounded-xl bg-sq-white px-6 py-3 text-sm font-semibold text-sq-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-sq-ice"
                  >
                    Book a Consultation
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                  >
                    <MapPin className="h-4 w-4" />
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
