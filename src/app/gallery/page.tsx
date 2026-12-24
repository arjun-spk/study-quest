import type { Metadata } from "next";
import { Camera, Info } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { AnimatedBackground, RevealOnScroll } from "@/components/motion";
import { GalleryExperience } from "@/components/gallery/GalleryExperience";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore Study Quest events, student achievements, university visits, consultancy activities, workshops, office spaces, and educational exhibitions.",
};

export default function GalleryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        {/* Gallery Hero */}
        <AnimatedBackground variant="hero" className="border-b border-sq-ice py-16 sm:py-20">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="down">
              <p className="inline-flex items-center gap-2 rounded-full bg-sq-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sq-royal shadow-xs">
                <Camera className="h-3.5 w-3.5" />
                Study Quest Gallery
              </p>
            </RevealOnScroll>
            <RevealOnScroll variant="up" delay={0.08}>
              <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight text-sq-navy sm:text-5xl">
                Moments, Milestones &amp; Consultancy Life
              </h1>
            </RevealOnScroll>
            <RevealOnScroll variant="up" delay={0.14}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-sq-navy/75 sm:text-lg">
                Browse events, workshops, university visits, student
                achievements, educational exhibitions, and office spaces. Filter
                by category or open any frame in the accessible lightbox.
              </p>
            </RevealOnScroll>
            <RevealOnScroll variant="up" delay={0.2}>
              <div className="mt-6 inline-flex items-start gap-2.5 rounded-xl border border-sq-royal/15 bg-sq-white/90 px-4 py-3 text-xs leading-relaxed text-sq-navy/75 shadow-xs">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sq-royal" />
                <span>
                  <strong className="font-semibold text-sq-navy">
                    Placeholder Notice:
                  </strong>{" "}
                  All frames below are labelled placeholder assets pending
                  official photographs from Study Quest Management. No stock
                  photos are presented as actual Study Quest events.
                </span>
              </div>
            </RevealOnScroll>
          </div>
        </AnimatedBackground>

        {/* Interactive Gallery */}
        <section className="py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <GalleryExperience />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
