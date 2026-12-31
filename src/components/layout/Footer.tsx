import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DESTINATIONS, SITE_CONFIG } from "@/lib/brand";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Cost Estimator", href: "/cost-estimator" },
  { label: "Student Resources", href: "/resources" },
  { label: "Gallery", href: "/gallery" },
  { label: "Book an Appointment", href: "/book-appointment" },
  { label: "Contact Us", href: "/contact" },
] as const;

function FacebookIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1Z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1Z" />
    </svg>
  );
}

/**
 * Structured Deep Navy Footer (SRS v2.0 + Updated Official Contact & Socials)
 * - Official logo inside a crisp white rounded container.
 * - Chitwan, Bharatpur-1, Sahid Chowk | 056-590772 & 985501453
 * - Socials: Facebook, Instagram, TikTok (LinkedIn removed)
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-sq-navy text-sq-white">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-sq-navy via-sq-cobalt/60 to-sq-navy"
      />
      {/* Subtle decorative arc geometry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 260"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 w-full opacity-10"
      >
        <path
          d="M-60 220 C 320 40, 740 280, 1280 60"
          stroke="#E8F1FA"
          strokeWidth="1.2"
        />
        <path
          d="M-80 140 C 360 280, 820 20, 1280 180"
          stroke="#1E73BE"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Study Quest Home">
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-sq-white/75">
              Guiding prospective students in Chitwan and across Nepal toward
              international education in Australia, New Zealand, the United
              Kingdom, the United States, and Europe — with transparent living
              cost planning.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.contact.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sq-white/15 bg-sq-white/5 px-3 py-1.5 text-xs font-medium text-sq-white/90 transition-colors hover:border-sq-cobalt hover:bg-sq-cobalt/25 hover:text-sq-white"
              >
                <FacebookIcon />
                Facebook
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sq-white/15 bg-sq-white/5 px-3 py-1.5 text-xs font-medium text-sq-white/90 transition-colors hover:border-sq-cobalt hover:bg-sq-cobalt/25 hover:text-sq-white"
              >
                <InstagramIcon />
                Instagram
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.contact.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sq-white/15 bg-sq-white/5 px-3 py-1.5 text-xs font-medium text-sq-white/90 transition-colors hover:border-sq-cobalt hover:bg-sq-cobalt/25 hover:text-sq-white"
              >
                <TikTokIcon />
                TikTok
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-ice/70">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sq-white/80 transition-colors hover:text-sq-white"
                  >
                    <span className="h-1 w-1 rounded-full bg-sq-cobalt opacity-70" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Study Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-ice/70">
              Study Destinations
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {DESTINATIONS.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="group block transition-colors"
                  >
                    <span className="font-medium text-sq-white/90 group-hover:text-sq-ice">
                      {dest.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-sq-white/55">
                      {dest.highlights.join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-sq-ice/70">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-sq-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sq-cobalt" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sq-cobalt" />
                <div className="flex flex-col gap-1">
                  {SITE_CONFIG.contact.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/[^0-9+]/g, "")}`}
                      className="font-mono text-xs tracking-wide transition-colors hover:text-sq-ice sm:text-sm"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sq-cobalt" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition-colors hover:text-sq-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 rounded-xl border border-sq-white/10 bg-sq-white/5 p-3.5 text-xs text-sq-white/70">
              Submitting an online enquiry requests a consultation time and does
              not automatically confirm an appointment.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sq-white/10 pt-6 text-xs text-sq-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.organization} ·{" "}
            {SITE_CONFIG.contact.address}. All rights reserved.
          </p>
          <p>
            Australia · New Zealand · United Kingdom · United States · Europe
            (Germany, France, Finland, Ireland)
          </p>
        </div>
      </div>
    </footer>
  );
}
