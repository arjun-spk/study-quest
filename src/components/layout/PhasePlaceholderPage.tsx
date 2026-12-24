import Link from "next/link";
import { ArrowLeft, ArrowRight, Construction } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { AnimatedBackground, RevealOnScroll } from "@/components/motion";

interface PhasePlaceholderPageProps {
  title: string;
  phase: "Phase 3" | "Phase 4" | "Phase 5";
  description: string;
  highlights?: readonly string[];
}

/**
 * Honest development placeholder for planned pages in Phases 3, 4, and 5.
 * Guarantees zero broken internal links during Phase 2 without introducing
 * fake forms, fake estimator results, or premature out-of-phase work.
 */
export function PhasePlaceholderPage({
  title,
  phase,
  description,
  highlights,
}: PhasePlaceholderPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <AnimatedBackground variant="hero" className="border-b border-sq-ice py-18 sm:py-24">
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="down">
              <span className="inline-flex items-center gap-2 rounded-full border border-sq-royal/20 bg-sq-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sq-royal shadow-xs">
                <Construction className="h-3.5 w-3.5" />
                Scheduled for {phase} · Route Active
              </span>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delay={0.08}>
              <h1 className="mt-5 text-3xl font-bold tracking-tight text-sq-navy sm:text-5xl">
                {title}
              </h1>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delay={0.14}>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-sq-navy/75 sm:text-lg">
                {description}
              </p>
            </RevealOnScroll>

            {highlights && highlights.length > 0 && (
              <RevealOnScroll variant="up" delay={0.2}>
                <div className="mt-8 rounded-2xl border border-sq-ice bg-sq-white p-6 shadow-sq-card">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-royal">
                    Planned Content &amp; Scope
                  </h2>
                  <ul className="mt-3 grid gap-2.5 text-sm text-sq-navy/80 sm:grid-cols-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sq-cobalt" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            )}

            <RevealOnScroll variant="up" delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-lg bg-sq-royal px-5 py-2.5 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-cobalt"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Home
                </Link>
                <Link
                  href="/gallery"
                  className="group inline-flex items-center gap-2 rounded-lg bg-sq-white px-5 py-2.5 text-sm font-semibold text-sq-navy shadow-xs ring-1 ring-sq-ice transition-colors hover:bg-sq-mist"
                >
                  Explore Gallery
                  <ArrowRight className="h-4 w-4 text-sq-royal transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </AnimatedBackground>
      </main>

      <Footer />
    </div>
  );
}
