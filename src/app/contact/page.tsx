import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import {
  AnimatedCard,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { SITE_CONFIG } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Study Quest at Chitwan, Bharatpur-1, Sahid Chowk. Call 056-590772, 9855013794, or 9855014531, email info@studyquest.com.np, or follow us on Facebook, Instagram, and TikTok.",
};

function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1Z" />
    </svg>
  );
}

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sahid+Chowk+Bharatpur-1+Chitwan+Nepal";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main id="main-content" className="flex-1">
        <PageHero
          eyebrow="Contact Study Quest"
          title="Get in Touch With Our Chitwan Office"
          subtitle="Reach out by phone or email, visit us at Bharatpur-1, Sahid Chowk, or submit an online appointment enquiry with your preferred destination and consultation time."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        />

        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* 3D Tilt Contact Cards */}
            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Address */}
              <StaggerItem>
                <AnimatedCard
                  maxTilt={5}
                  className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-shadow hover:shadow-sq-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                    Office Location
                  </h2>
                  <p className="mt-2 text-base font-bold text-sq-navy">
                    {SITE_CONFIG.contact.address}
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-sq-royal hover:text-sq-cobalt"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    Open in Maps
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </AnimatedCard>
              </StaggerItem>

              {/* Phone */}
              <StaggerItem>
                <AnimatedCard
                  maxTilt={5}
                  className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-shadow hover:shadow-sq-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                    Phone Numbers
                  </h2>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {SITE_CONFIG.contact.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/[^0-9+]/g, "")}`}
                        className="font-mono text-base font-bold text-sq-navy transition-colors hover:text-sq-royal"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                </AnimatedCard>
              </StaggerItem>

              {/* Email */}
              <StaggerItem>
                <AnimatedCard
                  maxTilt={5}
                  className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-shadow hover:shadow-sq-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                    Email
                  </h2>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="mt-2 break-all text-base font-bold text-sq-navy transition-colors hover:text-sq-royal"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  <p className="mt-auto pt-4 text-xs text-sq-navy/60">
                    For general questions &amp; follow-ups
                  </p>
                </AnimatedCard>
              </StaggerItem>

              {/* Hours */}
              <StaggerItem>
                <AnimatedCard
                  maxTilt={5}
                  className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-shadow hover:shadow-sq-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                    Office Hours
                  </h2>
                  <p className="mt-2 text-base font-bold text-sq-navy">
                    {SITE_CONFIG.contact.hours}
                  </p>
                  <p className="mt-auto pt-4 text-xs text-sq-navy/60">
                    Call ahead to confirm counsellor availability
                  </p>
                </AnimatedCard>
              </StaggerItem>
            </StaggerContainer>

            {/* Socials & Online Enquiry Card */}
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <RevealOnScroll variant="up" className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-sq-ice bg-sq-mist p-7 sm:p-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-sq-royal">
                      Social Channels
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-sq-navy">
                      Follow Study Quest
                    </h2>
                    <p className="mt-2 text-sm text-sq-navy/70">
                      Stay updated on information sessions, destination updates,
                      and student events across our official pages.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={SITE_CONFIG.contact.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy shadow-xs transition-all hover:-translate-y-0.5 hover:border-sq-royal/35 hover:text-sq-royal hover:shadow-sm"
                    >
                      <span>Facebook · @studyquesteducation</span>
                      <ArrowUpRight className="h-4 w-4 text-sq-royal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy shadow-xs transition-all hover:-translate-y-0.5 hover:border-sq-royal/35 hover:text-sq-royal hover:shadow-sm"
                    >
                      <span>Instagram · @studyquestchitwan</span>
                      <ArrowUpRight className="h-4 w-4 text-sq-royal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy shadow-xs transition-all hover:-translate-y-0.5 hover:border-sq-royal/35 hover:text-sq-royal hover:shadow-sm"
                    >
                      <span className="inline-flex items-center gap-2">
                        <TikTokIcon className="h-4 w-4 text-sq-royal" />
                        TikTok · @studyquest_education
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-sq-royal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={0.08} className="lg:col-span-7">
                <AnimatedCard
                  maxTilt={3}
                  className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F3A] via-[#12427A] to-[#145DA0] p-7 text-sq-white shadow-2xl sm:p-10"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sq-cobalt/25 blur-3xl"
                  />
                  <div className="relative">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-ice/80">
                      Online Consultation Enquiry
                    </p>
                    <h2 className="mt-2.5 text-2xl font-bold sm:text-3xl">
                      Prefer to Request a Consultation Online?
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-sq-ice/85 sm:text-base">
                      Submit our online consultation enquiry form with your
                      preferred study destination and consultation date/time.
                      Submitting an enquiry requests a consultation time and
                      does not automatically confirm an appointment.
                    </p>
                  </div>
                  <div className="relative mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/book-appointment"
                      className="group inline-flex items-center gap-2 rounded-xl bg-sq-white px-6 py-3.5 text-sm font-semibold text-sq-navy shadow-md transition-all hover:-translate-y-0.5 hover:bg-sq-ice"
                    >
                      Book an Appointment
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/cost-estimator"
                      className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3.5 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                    >
                      Cost Estimator
                    </Link>
                  </div>
                </AnimatedCard>
              </RevealOnScroll>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
