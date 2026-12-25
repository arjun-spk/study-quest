import type { Metadata } from "next";
import { Footer, Navbar } from "@/components/layout";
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
      </main>

      <Footer />
    </div>
  );
}
