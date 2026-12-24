import Link from "next/link";
import { ArrowLeft, Compass, Home } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { AnimatedBackground } from "@/components/motion";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <AnimatedBackground
          variant="hero"
          className="flex min-h-[65vh] items-center justify-center py-20"
        >
          <div className="relative mx-auto max-w-xl px-4 text-center sm:px-6">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sq-white text-sq-royal shadow-sq-card ring-1 ring-sq-ice">
              <Compass className="h-7 w-7" />
            </span>
            <p className="mt-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-sq-royal">
              Error 404
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-sq-navy sm:text-5xl">
              Page Not Found
            </h1>
            <p className="mt-4 text-base leading-relaxed text-sq-navy/75">
              The page you&apos;re looking for may have moved or doesn&apos;t
              exist. Let&apos;s get you back to exploring global study
              destinations.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-sq-royal px-6 py-3 text-sm font-semibold text-sq-white shadow-sm transition-colors hover:bg-sq-cobalt"
              >
                <Home className="h-4 w-4" />
                Back to Home
              </Link>
              <Link
                href="/destinations"
                className="inline-flex items-center gap-2 rounded-xl border border-sq-ice bg-sq-white px-6 py-3 text-sm font-semibold text-sq-navy shadow-xs transition-colors hover:bg-sq-mist"
              >
                <ArrowLeft className="h-4 w-4 text-sq-royal" />
                Study Destinations
              </Link>
            </div>
          </div>
        </AnimatedBackground>
      </main>

      <Footer />
    </div>
  );
}
