import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, MapPin, ShieldCheck } from "lucide-react";
import {
  AnimatedCard,
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion";
import { InteractiveGlobeCanvas } from "@/components/home/InteractiveGlobeCanvas";
import { SITE_CONFIG } from "@/lib/brand";

const PILLARS = [
  {
    icon: MapPin,
    title: "Local Guidance in Chitwan",
    detail: `Visit our office at ${SITE_CONFIG.contact.address} or reach us directly by phone and online enquiry.`,
  },
  {
    icon: Globe2,
    title: "5 Destinations, Country-Level Clarity",
    detail:
      "Compare Australia, New Zealand, the UK, the USA, and Europe (Germany, France, Finland, Ireland) in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Dual-Currency Living Cost Planning",
    detail:
      "View itemized monthly and annual estimates in local currency alongside Nepalese Rupees (NPR) with FX fallback.",
  },
  {
    icon: CheckCircle2,
    title: "Honest, Transparent Process",
    detail:
      "Clear planning notes, checklists, and consultation enquiries without exaggerated claims or auto-confirmed bookings.",
  },
] as const;

/**
 * "Why Choose Study Quest" section pairing SRS-aligned consultancy pillars
 * with our lightweight interactive 3D Canvas Globe.
 */
export function WhyChooseStudyQuest() {
  return (
    <section className="bg-sq-white py-20 sm:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-sq-royal/15 bg-gradient-to-br from-[#071529] via-[#0F3666] to-[#145DA0] p-7 text-sq-white shadow-[0_24px_60px_rgba(11,31,58,0.22)] sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left 3D Globe Visual */}
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <InteractiveGlobeCanvas />
              <p className="mt-2 text-center text-xs text-sq-ice/75">
                Drag Earth in any direction · Hover country flags to inspect routes
              </p>
            </div>

            {/* Right Pillars */}
            <div className="lg:col-span-7">
              <RevealOnScroll variant="up">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sq-ice/80">
                  Why Choose Study Quest
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-sq-white sm:text-4xl">
                  Built Around Real Clarity for Nepalese Students
                </h2>
              </RevealOnScroll>

              <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <StaggerItem key={pillar.title}>
                      <AnimatedCard
                        maxTilt={4}
                        className="group h-full rounded-2xl border border-sq-white/15 bg-sq-white/10 p-5 backdrop-blur-xs transition-all duration-300 hover:border-sq-white/35 hover:bg-sq-white/15"
                      >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sq-white/25 to-sq-white/10 text-sq-white ring-1 ring-sq-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                          <Icon className="h-5 w-5" strokeWidth={1.9} />
                        </div>
                        <h3 className="mt-3.5 text-base font-bold text-sq-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-sq-ice/80 sm:text-sm">
                          {pillar.detail}
                        </p>
                      </AnimatedCard>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl bg-sq-white px-5 py-3 text-sm font-semibold text-sq-navy transition-colors hover:bg-sq-ice"
                >
                  About Study Quest
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-2 rounded-xl border border-sq-white/25 bg-sq-white/10 px-5 py-3 text-sm font-semibold text-sq-white transition-colors hover:bg-sq-white/20"
                >
                  Student Checklists &amp; FAQs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
