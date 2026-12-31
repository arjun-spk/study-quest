import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CalendarCheck,
  Compass,
  Map,
  Users,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedBackground,
  AnimatedCard,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { CONSULTANCY_SERVICES, STUDY_JOURNEY_STEPS } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore Study Quest's educational consultancy services: destination guidance, living cost estimation, student resources, and consultation enquiries.",
};

const SERVICE_ICONS = {
  map: Map,
  calculator: Calculator,
  book: BookOpen,
  calendar: CalendarCheck,
  users: Users,
  compass: Compass,
} as const;

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Our Services"
          title="Practical Guidance for Every Stage of Planning"
          subtitle="Structured consultancy services focused on clarity, realistic living-cost expectations, and honest one-on-one guidance for prospective international students."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]}
        />

        {/* Services Grid */}
        <section className="py-20 sm:py-26">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="mt-6 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {CONSULTANCY_SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.icon];
                return (
                  <StaggerItem key={service.id}>
                    <AnimatedCard
                      maxTilt={4.5}
                      className="group relative flex h-full flex-col justify-between rounded-2xl bg-sq-white px-7 pb-6 pt-10 [--sq-uiverse-shadow:0_1px_2px_0_rgba(11,31,58,0.14),0_4px_14px_2px_rgba(20,93,160,0.1)] [box-shadow:var(--sq-uiverse-shadow)] transition-shadow duration-300 hover:[--sq-uiverse-shadow:0_6px_16px_0_rgba(11,31,58,0.16),0_12px_28px_4px_rgba(20,93,160,0.16)]"
                    >
                      {/* Floating Overlapping Service Icon */}
                      <span className="relative mx-auto -mt-17 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-sq-ice bg-gradient-to-br from-sq-navy to-sq-royal text-sq-white shadow-[0_8px_20px_rgba(11,31,58,0.18)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                        <Icon className="h-6 w-6" strokeWidth={1.9} />
                      </span>

                      <div className="flex-1">
                        <h2 className="text-xl font-bold text-sq-navy transition-colors group-hover:text-sq-royal">
                          {service.title}
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-sq-navy/75">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-sq-ice pt-4">
                        <Link
                          href="/book-appointment"
                          className="text-xs font-semibold text-sq-royal underline-offset-2 transition-colors hover:text-sq-navy hover:underline"
                        >
                          Enquire Now
                        </Link>
                        <span className="rounded-lg bg-sq-ice px-3 py-1 font-mono text-xs font-bold text-sq-royal transition-colors duration-200 group-hover:bg-sq-navy group-hover:text-sq-white">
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

        {/* How Consultation Works */}
        <section className="border-y border-sq-ice bg-sq-mist py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                  How It Works
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                  From Research to Consultation
                </h2>
              </div>
            </RevealOnScroll>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STUDY_JOURNEY_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sq-navy font-mono text-sm font-bold text-sq-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-sq-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedBackground
              variant="navy"
              className="rounded-3xl px-6 py-12 text-center text-sq-white sm:px-12 sm:py-14"
            >
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Discuss Your Study Options?
                </h2>
                <p className="mt-3 text-sm text-sq-ice/85 sm:text-base">
                  Submit a consultation enquiry online or prepare with our
                  Student Resources checklist first.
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
                    href="/resources"
                    className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3 text-sm font-semibold text-sq-white hover:bg-sq-white/20"
                  >
                    Student Resources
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
