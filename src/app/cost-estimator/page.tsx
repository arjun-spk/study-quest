import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { Footer, Navbar } from "@/components/layout";
import { RevealOnScroll } from "@/components/motion";
import { PageHero } from "@/components/shared/PageHero";
import { LivingCostEstimator } from "@/components/estimator/LivingCostEstimator";

export const metadata: Metadata = {
  title: "Student Living Cost Estimator",
  description:
    "Calculate estimated monthly and annual student living expenses across Australia, New Zealand, the UK, the USA, and Europe (Germany, France, Finland, Ireland) in local currency and NPR.",
};

export default function CostEstimatorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-sq-white text-sq-navy">
      <Navbar />

      <main className="flex-1">
        <PageHero
          eyebrow="Interactive Tool"
          title="Student Living Cost Estimator"
          subtitle="Estimate monthly and annual living expenses across 5 destinations and 24 cities — with Europe country-then-city selection, lifestyle controls, and dual display in local currency and NPR."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Cost Estimator" },
          ]}
        />

        <section className="bg-sq-mist/60 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <LivingCostEstimator />
          </div>
        </section>

        {/* Methodology Section */}
        <section className="border-t border-sq-ice bg-sq-white py-14 sm:py-18">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <RevealOnScroll variant="up">
              <div className="rounded-3xl border border-sq-ice bg-sq-mist p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sq-white text-sq-royal shadow-xs">
                    <Calculator className="h-5 w-5" />
                  </span>
                  <h2 className="text-xl font-bold text-sq-navy">
                    Calculation Methodology (SRS v2.0)
                  </h2>
                </div>
                <div className="mt-5 grid gap-4 text-sm text-sq-navy/80 sm:grid-cols-3">
                  <div className="rounded-2xl border border-sq-ice bg-sq-white p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-sq-royal">
                      Total Monthly (Local)
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-sq-navy/70">
                      Accommodation + Food &amp; Groceries + Transportation +
                      Utilities + Internet/Mobile + Personal Expenses.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-sq-ice bg-sq-white p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-sq-royal">
                      Total Annual (Local)
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-sq-navy/70">
                      Total Monthly Cost (Local) × 12 months.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-sq-ice bg-sq-white p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-sq-royal">
                      NPR Estimate
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-sq-navy/70">
                      Local Currency Estimate × Latest Retrieved Exchange Rate
                      (with cached fallback if offline).
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
