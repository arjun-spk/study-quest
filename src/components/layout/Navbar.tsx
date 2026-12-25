"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe2,
  Menu,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { DESTINATIONS, PRIMARY_NAV_LINKS } from "@/lib/brand";
import { MOTION_EASE } from "@/lib/animation/presets";

/**
 * Sticky Responsive Navigation Bar (Phase 2)
 * - Clean pure white surface with subtle scrolled state elevation.
 * - Animated active route indicator (Framer Motion layoutId).
 * - Accessible desktop Destinations dropdown (Australia, UK, USA, Europe).
 * - Smooth animated mobile navigation drawer with Escape-key dismissal.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  function isRouteActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <motion.header
      initial={false}
      animate={{
        y: 0,
      }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-sq-ice/90 bg-sq-white/90 shadow-[0_8px_30px_rgba(11,31,58,0.08)] backdrop-blur-xl"
          : "border-b border-sq-ice/60 bg-sq-white"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-sq-navy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-sq-white"
      >
        Skip to main content
      </a>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-18"
        }`}
      >
        <motion.div
          animate={{ scale: scrolled ? 0.94 : 1 }}
          transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
          className="origin-left"
        >
          <Link
            href="/"
            aria-label="Study Quest Home"
            className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sq-cobalt"
          >
            <BrandLogo variant="light" />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredHref(null)}
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            const isHovered = hoveredHref === item.href;

            if ("hasDropdown" in item && item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setDropdownOpen(true);
                    setHoveredHref(item.href);
                  }}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((open) => !open)}
                    className={`relative inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "text-sq-royal"
                        : "text-sq-navy/80 hover:text-sq-royal"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="sq-nav-hover-bg"
                        transition={{ duration: 0.2, ease: MOTION_EASE.outExpo }}
                        className="absolute inset-0 -z-10 rounded-xl bg-sq-mist"
                      />
                    )}
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180 text-sq-royal" : ""
                      }`}
                    />
                    {active && (
                      <motion.span
                        layoutId="sq-nav-active-pill"
                        className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-sq-royal"
                        transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: MOTION_EASE.outExpo }}
                        className="absolute left-0 top-full w-76 pt-2"
                      >
                        <div className="overflow-hidden rounded-2xl border border-sq-ice bg-sq-white p-2 shadow-sq-card-hover">
                          <Link
                            href="/destinations"
                            role="menuitem"
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold text-sq-navy transition-colors hover:bg-sq-mist hover:text-sq-royal"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Globe2 className="h-4 w-4 text-sq-royal" />
                              All Study Destinations
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-sq-royal" />
                          </Link>
                          <div className="my-1.5 h-px bg-sq-ice" />
                          {DESTINATIONS.map((dest) => (
                            <Link
                              key={dest.slug}
                              href={`/destinations/${dest.slug}`}
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-sq-mist"
                            >
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-sq-navy group-hover:text-sq-royal">
                                    {dest.name}
                                  </span>
                                  {dest.isRegional && (
                                    <span className="rounded bg-sq-ice px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sq-royal">
                                      Region
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs text-sq-navy/60">
                                  {dest.highlights.join(" · ")}
                                </p>
                              </div>
                              <span className="mt-0.5 rounded bg-sq-ice px-1.5 py-0.5 font-mono text-[10px] font-semibold text-sq-royal">
                                {dest.currencies.join("/")}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-sq-royal"
                    : "text-sq-navy/80 hover:text-sq-royal"
                }`}
              >
                {isHovered && (
                  <motion.span
                    layoutId="sq-nav-hover-bg"
                    transition={{ duration: 0.2, ease: MOTION_EASE.outExpo }}
                    className="absolute inset-0 -z-10 rounded-xl bg-sq-mist"
                  />
                )}
                {item.label}
                {active && (
                  <motion.span
                    layoutId="sq-nav-active-pill"
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-sq-royal"
                    transition={{ duration: 0.25, ease: MOTION_EASE.outExpo }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <motion.div
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="hidden items-center gap-3 lg:flex"
        >
          <Link
            href="/book-appointment"
            className="group inline-flex items-center gap-2 rounded-xl bg-sq-royal px-4.5 py-2.5 text-sm font-semibold text-sq-white shadow-sm transition-all duration-200 hover:bg-sq-cobalt hover:shadow-md"
          >
            Book a Consultation
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sq-ice bg-sq-white text-sq-navy transition-colors hover:bg-sq-mist lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-18 z-40 bg-sq-navy/35 backdrop-blur-xs lg:hidden"
            />
            <motion.nav
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: MOTION_EASE.outExpo }}
              className="fixed bottom-0 right-0 top-18 z-50 flex w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-sq-ice bg-sq-white p-5 shadow-2xl lg:hidden"
            >
              <div className="space-y-1">
                {PRIMARY_NAV_LINKS.map((item) => {
                  const active = isRouteActive(item.href);

                  if ("hasDropdown" in item && item.hasDropdown) {
                    return (
                      <div key={item.href} className="rounded-xl">
                        <button
                          type="button"
                          aria-expanded={mobileDestOpen}
                          onClick={() => setMobileDestOpen((v) => !v)}
                          className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-base font-semibold transition-colors ${
                            active
                              ? "bg-sq-ice text-sq-royal"
                              : "text-sq-navy hover:bg-sq-mist"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileDestOpen ? "rotate-180 text-sq-royal" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {mobileDestOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: MOTION_EASE.outExpo }}
                              className="overflow-hidden pl-4"
                            >
                              <div className="mt-1 space-y-1 border-l-2 border-sq-ice pl-3">
                                <Link
                                  href="/destinations"
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-lg px-3 py-2 text-sm font-medium text-sq-royal hover:bg-sq-mist"
                                >
                                  All Destinations Overview
                                </Link>
                                {DESTINATIONS.map((dest) => (
                                  <Link
                                    key={dest.slug}
                                    href={`/destinations/${dest.slug}`}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-sq-navy/85 hover:bg-sq-mist hover:text-sq-royal"
                                  >
                                    <span>{dest.name}</span>
                                    <span className="font-mono text-[10px] font-semibold text-sq-royal">
                                      {dest.currencies.join("/")}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3.5 py-3 text-base font-semibold transition-colors ${
                        active
                          ? "bg-sq-ice text-sq-royal"
                          : "text-sq-navy hover:bg-sq-mist"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-sq-ice pt-5">
                <Link
                  href="/book-appointment"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-sq-royal px-5 py-3.5 text-sm font-semibold text-sq-white shadow-sm transition-colors hover:bg-sq-cobalt"
                >
                  Book a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-center text-xs text-sq-navy/55">
                  Study Quest (Nepal) · AU · NZ · UK · USA · Europe
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
