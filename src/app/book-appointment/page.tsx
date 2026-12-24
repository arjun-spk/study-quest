import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { RevealOnScroll } from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";
import { SITE_CONFIG } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Submit a consultation enquiry to Study Quest (Chitwan, Bharatpur-1, Sahid Chowk) with your preferred study destination and appointment time.",
};

export default function BookAppointmentPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Consultation Enquiry"
          title="Book a Consultation"
          subtitle="Send your preferred study destination and consultation time to our Chitwan team. Submitting an enquiry does not automatically confirm an appointment — we will follow up directly."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Book an Appointment" },
          ]}
        />

        <section className="bg-sq-mist/60 py-12 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Form Column */}
              <RevealOnScroll variant="up" className="lg:col-span-8">
                <AppointmentForm />
              </RevealOnScroll>

              {/* Right Office Contact Sidebar */}
              <RevealOnScroll
                variant="up"
                delay={0.08}
                className="space-y-5 lg:col-span-4"
              >
                <div className="rounded-3xl bg-sq-navy p-7 text-sq-white shadow-xl">
                  <h2 className="text-xl font-bold">Direct Office Contact</h2>
                  <p className="mt-2 text-sm text-sq-ice/80">
                    Prefer to speak with us right away or visit in person?
                  </p>

                  <ul className="mt-6 space-y-4 text-sm text-sq-ice/90">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8CC3F5]" />
                      <span>{SITE_CONFIG.contact.address}</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8CC3F5]" />
                      <div className="flex flex-col gap-1">
                        {SITE_CONFIG.contact.phones.map((num) => (
                          <a
                            key={num}
                            href={`tel:${num.replace(/[^0-9+]/g, "")}`}
                            className="font-mono font-semibold hover:text-sq-white"
                          >
                            {num}
                          </a>
                        ))}
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8CC3F5]" />
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="break-all hover:text-sq-white"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8CC3F5]" />
                      <span>{SITE_CONFIG.contact.hours}</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <div className="flex items-center gap-2 text-sq-royal">
                    <Calculator className="h-5 w-5" />
                    <h3 className="text-base font-bold text-sq-navy">
                      Estimate Costs First?
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                    Compare monthly and annual living expenses across all 5
                    destinations and 24 cities before your consultation.
                  </p>
                  <Link
                    href="/cost-estimator"
                    className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sq-royal hover:text-sq-cobalt"
                  >
                    Open Cost Estimator
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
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
