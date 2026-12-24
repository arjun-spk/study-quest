import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { InteractiveChecklist } from "@/components/resources/InteractiveChecklist";
import { FaqAccordion } from "@/components/resources/FaqAccordion";
import { RESOURCE_GUIDES } from "@/data/resources";

export const metadata: Metadata = {
  title: "Student Resources",
  description:
    "Interactive pre-consultation checklist, planning guides, and FAQs for prospective international students preparing with Study Quest.",
};

export default function ResourcesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Student Resources"
          title="Checklists, Guides & Common Questions"
          subtitle="Practical planning tools to help you prepare your research, academic documents, and budget expectations before consulting with Study Quest."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Student Resources" },
          ]}
        />

        {/* Interactive Checklist */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <InteractiveChecklist />
            </RevealOnScroll>
          </div>
        </section>

        {/* Curated Guides */}
        <section className="border-y border-sq-ice bg-sq-mist py-16 sm:py-22">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                  <BookOpen className="h-3.5 w-3.5" />
                  Planning Guides
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                  Quick Links to Essential Information
                </h2>
              </div>
            </RevealOnScroll>

            <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {RESOURCE_GUIDES.map((guide) => (
                <StaggerItem key={guide.id}>
                  <Link
                    href={guide.href}
                    className="group flex h-full flex-col rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card transition-all duration-300 hover:-translate-y-1 hover:border-sq-royal/30 hover:shadow-sq-card-hover"
                  >
                    <span className="w-fit rounded-full bg-sq-ice px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sq-royal">
                      {guide.category}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-sq-navy group-hover:text-sq-royal">
                      {guide.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-sq-navy/70">
                      {guide.summary}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-sq-royal">
                      {guide.ctaLabel}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-16 sm:py-22">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="mb-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-royal">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-4xl">
                  Answers Before You Reach Out
                </h2>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delay={0.08}>
              <FaqAccordion />
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
