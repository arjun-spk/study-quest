import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { SITE_CONFIG } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Study Quest at Chitwan, Bharatpur-1, Sahid Chowk. Call 056-590772 or 985501453, email info@studyquest.com.np, or follow us on Facebook, Instagram, and TikTok.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Contact Study Quest"
          title="Get in Touch With Our Chitwan Office"
          subtitle="Reach out by phone or email, visit us at Sahid Chowk, or submit an online appointment enquiry with your preferred destination and consultation time."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        />

        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Address */}
              <StaggerItem>
                <div className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-sq-royal">
                    Office Location
                  </h2>
                  <p className="mt-2 text-base font-bold text-sq-navy">
                    {SITE_CONFIG.contact.address}
                  </p>
                  <p className="mt-1 text-xs text-sq-navy/60">Nepal</p>
                </div>
              </StaggerItem>

              {/* Phone */}
              <StaggerItem>
                <div className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-sq-royal">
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
                </div>
              </StaggerItem>

              {/* Email */}
              <StaggerItem>
                <div className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Mail className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-sq-royal">
                    Email
                  </h2>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="mt-2 break-all text-base font-bold text-sq-navy transition-colors hover:text-sq-royal"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  <p className="mt-1 text-xs text-sq-navy/60">
                    For general questions &amp; follow-ups
                  </p>
                </div>
              </StaggerItem>

              {/* Hours */}
              <StaggerItem>
                <div className="flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sq-ice text-sq-royal">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-sm font-bold uppercase tracking-wider text-sq-royal">
                    Office Hours
                  </h2>
                  <p className="mt-2 text-base font-bold text-sq-navy">
                    {SITE_CONFIG.contact.hours}
                  </p>
                  <p className="mt-1 text-xs text-sq-navy/60">
                    Call ahead to confirm counsellor availability
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Socials & Online Enquiry Card */}
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <RevealOnScroll variant="up" className="lg:col-span-5">
                <div className="h-full rounded-2xl border border-sq-ice bg-sq-mist p-7">
                  <h2 className="text-xl font-bold text-sq-navy">
                    Follow Study Quest
                  </h2>
                  <p className="mt-2 text-sm text-sq-navy/70">
                    Stay updated on information sessions, destination updates,
                    and student events through our official social channels.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={SITE_CONFIG.contact.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy transition-colors hover:border-sq-royal/35 hover:text-sq-royal"
                    >
                      Facebook
                      <ArrowUpRight className="h-4 w-4 text-sq-royal" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy transition-colors hover:border-sq-royal/35 hover:text-sq-royal"
                    >
                      Instagram
                      <ArrowUpRight className="h-4 w-4 text-sq-royal" />
                    </a>
                    <a
                      href={SITE_CONFIG.contact.socials.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-sq-ice bg-sq-white px-4 py-3.5 text-sm font-semibold text-sq-navy transition-colors hover:border-sq-royal/35 hover:text-sq-royal"
                    >
                      TikTok
                      <ArrowUpRight className="h-4 w-4 text-sq-royal" />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={0.08} className="lg:col-span-7">
                <div className="flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-sq-navy to-sq-royal p-7 text-sq-white shadow-xl sm:p-9">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-ice/80">
                      Online Consultation Enquiry
                    </p>
                    <h2 className="mt-2.5 text-2xl font-bold sm:text-3xl">
                      Prefer to Request a Consultation Online?
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-sq-ice/85 sm:text-base">
                      Our validated appointment enquiry form (with spam
                      protection and email notification to Study Quest staff) is
                      scheduled for Phase 5. Submitting an enquiry requests a
                      consultation time and does not automatically confirm an
                      appointment.
                    </p>
                  </div>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/book-appointment"
                      className="group inline-flex items-center gap-2 rounded-xl bg-sq-white px-6 py-3 text-sm font-semibold text-sq-navy hover:bg-sq-ice"
                    >
                      Go to Appointment Page
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/resources"
                      className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-6 py-3 text-sm font-semibold text-sq-white hover:bg-sq-white/20"
                    >
                      Browse Resources
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
