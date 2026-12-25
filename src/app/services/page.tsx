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
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CONSULTANCY_SERVICES.map((service, idx) => {
                const Icon = SERVICE_ICONS[service.icon];
                return (
                  <StaggerItem key={service.id}>
                    <article className="group flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-7 shadow-sq-card transition-all duration-300 hover:-translate-y-1 hover:border-sq-royal/30 hover:shadow-sq-card-hover">
                      <div className="flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sq-ice via-sq-white to-sq-mist text-sq-royal shadow-xs ring-1 ring-sq-royal/15 transition-all duration-300 group-hover:scale-105 group-hover:from-sq-royal group-hover:to-sq-cobalt group-hover:text-sq-white">
                          <Icon className="h-5 w-5" strokeWidth={1.9} />
                        </div>
                        <span className="font-mono text-xs font-bold text-sq-royal/50">
                          0{idx + 1}
                        </span>
                      </div>
                      <h2 className="mt-5 text-xl font-bold text-sq-navy">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-sq-navy/75">
                        {service.description}
                      </p>
                    </article>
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
