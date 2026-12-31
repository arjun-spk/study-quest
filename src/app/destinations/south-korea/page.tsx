import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, FileCheck2, Info } from "lucide-react";
import { DestinationGuideView } from "@/components/destinations/DestinationGuideView";
import { DESTINATION_GUIDES } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Study in South Korea — Embassy Token Registration Jan 8–11",
  description:
    "Explore studying in South Korea from Nepal: Korea Embassy academic document verification token registration (Jan 8–11, 2027 random selection lottery), D-4 language & D-2 degree pathways, and Seoul/Busan universities.",
};

export default function SouthKoreaDestinationPage() {
  return (
    <>
      {/* Top Embassy Token Registration Notice Bar */}
      <div className="border-b border-amber-300/60 bg-gradient-to-r from-[#071529] via-[#145DA0] to-[#071529] px-4 py-2.5 text-center text-xs font-semibold text-sq-white sm:text-sm">
        <span className="inline-flex flex-wrap items-center justify-center gap-2">
          <CalendarClock className="h-4 w-4 text-[#FDE047]" />
          <span className="rounded-full bg-[#FDE047] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sq-navy">
            Embassy Update
          </span>
          <span>
            Korea Embassy Token Registration (Random Selection) opens{" "}
            <strong className="text-[#FDE047]">January 8 – January 11, 2027</strong>{" "}
            for academic document verification.
          </span>
        </span>
      </div>

      {/* Verified Korea Embassy Token Update Summary Card */}
      <section className="border-b border-amber-200/80 bg-amber-50/70 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-amber-300/70 bg-sq-white p-6 shadow-xs lg:grid-cols-12 lg:items-center sm:p-8">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-800">
                <FileCheck2 className="h-4 w-4 text-amber-600" />
                Korea Embassy Nepal · Consular Confirmation Update
              </p>
              <h2 className="mt-2 text-xl font-bold text-sq-navy sm:text-2xl">
                New Online Registration &amp; Random Selection (&ldquo;Token&rdquo;) System
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-sq-navy/75">
                The Embassy of the Republic of Korea in Nepal has replaced
                first-come, first-served token booking with an online
                registration and random selection lottery for{" "}
                <strong className="font-semibold text-sq-navy">
                  academic document verification
                </strong>{" "}
                (required for D-2 degree and D-4 language student visas).
              </p>

              <ul className="mt-4 grid gap-2.5 text-xs text-sq-navy/80 sm:grid-cols-2 sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Special Window:</strong> Jan 8 – Jan 11, 2027
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Regular Cycle:</strong> 3–5 days after the 15th of even months
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Prerequisites:</strong> MoEST &amp; MoFA stamps ready first
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    <strong>Results:</strong> Sent by email within ~1 week; re-apply next cycle if not selected
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/70 p-5 lg:col-span-5">
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-amber-950">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  Always submit registration only through the official Embassy
                  of the Republic of Korea in Nepal portal/notices. Avoid
                  unverified third-party links.
                </span>
              </div>
              <Link
                href="/book-appointment"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sq-navy px-5 py-3 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-royal"
              >
                Prepare Documents With Study Quest
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <DestinationGuideView guide={DESTINATION_GUIDES["south-korea"]} />
    </>
  );
}
