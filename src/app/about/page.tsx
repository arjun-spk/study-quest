import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  ShieldCheck,
  Target,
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

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="About Study Quest"
          title="Guiding Nepalese Students Toward Informed Global Choices"
          subtitle="Study Quest is an educational consultancy based in Chitwan, Nepal, focused on helping prospective students explore international study destinations, understand living expenses, and plan consultations with confidence."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        />

        {/* Mission & Overview */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <RevealOnScroll variant="up">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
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
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/destinations"
                      className="group inline-flex items-center gap-2 rounded-xl bg-sq-royal px-5 py-3 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-cobalt"
                    >
                      Explore Destinations
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl border border-sq-ice bg-sq-mist px-5 py-3 text-sm font-semibold text-sq-navy transition-colors hover:bg-sq-ice"
                    >
                      <MapPin className="h-4 w-4 text-sq-royal" />
                      Visit Our Office
                    </Link>
                  </div>
                </RevealOnScroll>
              </div>

              <div className="lg:col-span-6">
                <RevealOnScroll variant="scale">
                  <div className="rounded-[2rem] border border-sq-ice bg-sq-mist p-7 sm:p-10">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sq-navy text-sq-white">
                        <Compass className="h-6 w-6" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                          Our Mission
                        </p>
                        <h3 className="text-xl font-bold text-sq-navy">
                          Clarity Before Commitment
                        </h3>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-sq-navy/75 sm:text-base">
                      To empower prospective international students and their
                      families with centralized, honest destination guidance and
                      transparent living-cost awareness — making the journey from
                      first research to consultation calm, organized, and
                      trustworthy.
                    </p>
                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-sq-royal/12 pt-6">
                      <div>
                        <p className="font-mono text-2xl font-bold text-sq-royal">
                          5
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-sq-navy/65">
                          Primary Destinations
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-2xl font-bold text-sq-royal">
                          AU · NZ · UK · US · EU
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-sq-navy/65">
                          Regional &amp; Country Coverage
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="border-y border-sq-ice bg-sq-mist py-16 sm:py-22">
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

            <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <StaggerItem key={val.title}>
                    <article className="h-full rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-sq-navy">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                        {val.description}
                      </p>
                    </article>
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
              className="rounded-3xl px-6 py-12 text-center text-sq-white sm:px-12 sm:py-14"
            >
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Speak Directly With the Study Quest Team
                </h2>
                <p className="mt-3 text-sm text-sq-ice/85 sm:text-base">
                  Visit us at {SITE_CONFIG.contact.address} or submit a
                  consultation enquiry online.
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
                    href="/gallery"
                    className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3 text-sm font-semibold text-sq-white hover:bg-sq-white/20"
                  >
                    View Gallery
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
