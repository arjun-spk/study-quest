import type { DestinationConfig } from "@/types";

/**
 * Study Quest — Brand Tokens, Site Configuration & 14-Page Route Registry
 * Single source of truth aligned with SRS v2.0 + Change Requests 01, 02 & New Zealand addition.
 */

export const BRAND_COLORS = {
  navy: "#0B1F3A", // Primary Dark: headings, primary wordmark, dark footer, table headers
  royal: "#145DA0", // Primary Brand: primary buttons, active nav states, key links, section rules
  cobalt: "#1E73BE", // Interactive: hover states, interactive highlights, estimator controls
  ice: "#E8F1FA", // Surface Tint: soft badges, active rows, secondary button surfaces
  mist: "#F4F8FC", // Section Tint: alternating page sections, callout panels, zebra table rows
  white: "#FFFFFF", // Base Canvas: main page background and content cards
  crimson: "#D61C1C", // Micro-Accent: form error states and minimal notification dots only
} as const;

export const SITE_CONFIG = {
  name: "Study Quest",
  tagline: "International Education Consultancy & Student Living Cost Estimator",
  description:
    "Explore international study destinations across Australia, New Zealand, the United Kingdom, the United States, and Europe with Study Quest (Chitwan, Nepal) — including living cost estimation in local currency and NPR.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  organization: "Study Quest (Nepal)",
  logoPath: "/images/logo.png",
  contact: {
    phones: ["056-590772", "9855013794", "9855014531"] as const,
    phone: "056-590772 / 9855013794 / 9855014531",
    email: "info@studyquest.com.np",
    address: "Chitwan, Bharatpur-1, Sahid Chowk",
    hours: "Sun – Fri · 9:30 AM – 6:00 PM",
    socials: {
      facebook: "https://www.facebook.com/studyquesteducation",
      instagram: "https://www.instagram.com/studyquestchitwan?jplx=ZDNlZDc0MzIxNw==",
      tiktok: "https://www.tiktok.com/@studyquest_education?is_from_webapp=1&sender_device=pc",
    },
  },
} as const;

export interface RouteItem {
  number: string;
  title: string;
  href: string;
  description: string;
  phase: "Phase 2" | "Phase 3" | "Phase 4" | "Phase 5";
}

/**
 * Approved 14-Page Sitemap
 * - Australia, New Zealand, United Kingdom, United States, Europe (regional)
 * - Dedicated Gallery page included
 */
export const SITE_ROUTES: readonly RouteItem[] = [
  {
    number: "01",
    title: "Home",
    href: "/",
    description:
      "Public landing page with hero, 5-destination explorer, services, estimator preview, study journey, gallery collage, and consultation CTA",
    phase: "Phase 2",
  },
  {
    number: "02",
    title: "About Us",
    href: "/about",
    description: "Consultancy background, mission, values, and organizational overview",
    phase: "Phase 3",
  },
  {
    number: "03",
    title: "Our Services",
    href: "/services",
    description: "Detailed overview of Study Quest's educational consultancy services",
    phase: "Phase 3",
  },
  {
    number: "04",
    title: "Study Destinations",
    href: "/destinations",
    description: "Overview and comparison of Australia, New Zealand, the UK, the USA, and Europe",
    phase: "Phase 3",
  },
  {
    number: "05",
    title: "Australia",
    href: "/destinations/australia",
    description: "Study guide, student guidance, and cost overview for Australia (AUD)",
    phase: "Phase 3",
  },
  {
    number: "06",
    title: "New Zealand",
    href: "/destinations/new-zealand",
    description: "Study guide, student guidance, and cost overview for New Zealand (NZD)",
    phase: "Phase 3",
  },
  {
    number: "07",
    title: "United Kingdom",
    href: "/destinations/united-kingdom",
    description: "Study guide, student guidance, and cost overview for the UK (GBP)",
    phase: "Phase 3",
  },
  {
    number: "08",
    title: "United States",
    href: "/destinations/united-states",
    description: "Study guide, student guidance, and cost overview for the USA (USD)",
    phase: "Phase 3",
  },
  {
    number: "09",
    title: "Europe",
    href: "/destinations/europe",
    description:
      "Regional study guide covering Germany, France, Finland, and Ireland (EUR)",
    phase: "Phase 3",
  },
  {
    number: "10",
    title: "Cost Estimator",
    href: "/cost-estimator",
    description:
      "Interactive monthly and annual living expense calculator with local currency and NPR conversion",
    phase: "Phase 4",
  },
  {
    number: "11",
    title: "Student Resources",
    href: "/resources",
    description: "Helpful checklists, guides, and FAQs for prospective international students",
    phase: "Phase 3",
  },
  {
    number: "12",
    title: "Gallery",
    href: "/gallery",
    description:
      "Filterable photo gallery with lightbox showcasing events, achievements, university visits, and consultancy activities",
    phase: "Phase 2",
  },
  {
    number: "13",
    title: "Book an Appointment",
    href: "/book-appointment",
    description: "Validated online consultation enquiry form with email notification",
    phase: "Phase 5",
  },
  {
    number: "14",
    title: "Contact Us",
    href: "/contact",
    description: "Official phone, email, social media links, and office location details",
    phase: "Phase 3",
  },
] as const;

/**
 * Approved Primary Study Destinations (5 Destinations — Real Photography Wired)
 */
export const DESTINATIONS: readonly DestinationConfig[] = [
  {
    code: "AU",
    name: "Australia",
    slug: "australia",
    regionLabel: "Australia",
    isRegional: false,
    imagePath: "/images/Aus.jpeg",
    imageAlt: "Australia study destination skyline",
    tagline: "World-class campuses & vibrant student cities",
    summary:
      "Explore globally ranked universities, coastal student cities, and practical career-oriented programs across Australia.",
    highlights: ["Sydney", "Melbourne", "Brisbane", "Perth"],
    currencies: ["AUD"],
    countries: [
      {
        slug: "australia",
        name: "Australia",
        currency: "AUD",
        cities: ["Sydney", "Melbourne", "Brisbane", "Perth"],
      },
    ],
    accentTone: "royal",
  },
  {
    code: "NZ",
    name: "New Zealand",
    slug: "new-zealand",
    regionLabel: "New Zealand",
    isRegional: false,
    imagePath: "/images/NZ.jpeg",
    imageAlt: "New Zealand study destination scenery",
    tagline: "Safe, welcoming campuses & research excellence",
    summary:
      "Experience supportive academic environments, globally respected degrees, and balanced student living in New Zealand.",
    highlights: ["Auckland", "Wellington", "Christchurch", "Dunedin"],
    currencies: ["NZD"],
    countries: [
      {
        slug: "new-zealand",
        name: "New Zealand",
        currency: "NZD",
        cities: ["Auckland", "Wellington", "Christchurch", "Dunedin"],
      },
    ],
    accentTone: "cobalt",
  },
  {
    code: "GB",
    name: "United Kingdom",
    slug: "united-kingdom",
    regionLabel: "UK",
    isRegional: false,
    imagePath: "/images/UK.jpeg",
    imageAlt: "United Kingdom study destination landmark",
    tagline: "Historic universities & focused degree pathways",
    summary:
      "Discover academically prestigious institutions, diverse cultural hubs, and internationally recognized qualifications in the UK.",
    highlights: ["London", "Manchester", "Birmingham", "Edinburgh"],
    currencies: ["GBP"],
    countries: [
      {
        slug: "united-kingdom",
        name: "United Kingdom",
        currency: "GBP",
        cities: ["London", "Manchester", "Birmingham", "Edinburgh"],
      },
    ],
    accentTone: "navy",
  },
  {
    code: "US",
    name: "United States",
    slug: "united-states",
    regionLabel: "USA",
    isRegional: false,
    imagePath: "/images/US.jpeg",
    imageAlt: "United States study destination cityscape",
    tagline: "Research innovation & flexible degree systems",
    summary:
      "Compare leading research universities, broad academic flexibility, and dynamic campus environments across major US cities.",
    highlights: ["New York", "Boston", "Chicago", "Austin"],
    currencies: ["USD"],
    countries: [
      {
        slug: "united-states",
        name: "United States",
        currency: "USD",
        cities: ["New York", "Boston", "Chicago", "Austin"],
      },
    ],
    accentTone: "cobalt",
  },
  {
    code: "KR",
    name: "South Korea",
    slug: "south-korea",
    regionLabel: "South Korea",
    isRegional: false,
    imagePath: "/images/KR.jpeg",
    imageAlt: "Seoul South Korea skyline and N Seoul Tower",
    tagline: "Tech-driven campuses, scholarships & vibrant student cities",
    summary:
      "Explore affordable D-4 language & D-2 degree pathways across Seoul, Busan, and Daegu — with active GKS and university scholarships for Nepali students.",
    highlights: ["Seoul", "Busan", "Incheon", "Daegu"],
    currencies: ["KRW"],
    countries: [
      {
        slug: "south-korea",
        name: "South Korea",
        currency: "KRW",
        cities: ["Seoul", "Busan", "Incheon", "Daegu"],
      },
    ],
    accentTone: "royal",
    notice: "Token Reg: Jan 8–11",
  },
  {
    code: "EU",
    name: "Europe",
    slug: "europe",
    regionLabel: "European Region",
    isRegional: true,
    imagePath: "/images/EU.jpeg",
    imageAlt: "European study destinations architecture",
    tagline: "Multi-country options across Germany, France, Finland & Ireland",
    summary:
      "Browse regional study opportunities across four initial European countries — each with distinct city options and local currency support.",
    highlights: ["Germany", "France", "Finland", "Ireland"],
    currencies: ["EUR"],
    countries: [
      {
        slug: "germany",
        name: "Germany",
        currency: "EUR",
        cities: ["Berlin", "Munich"],
      },
      {
        slug: "france",
        name: "France",
        currency: "EUR",
        cities: ["Paris", "Lyon"],
      },
      {
        slug: "finland",
        name: "Finland",
        currency: "EUR",
        cities: ["Helsinki", "Tampere"],
      },
      {
        slug: "ireland",
        name: "Ireland",
        currency: "EUR",
        cities: ["Dublin", "Cork"],
      },
    ],
    accentTone: "slate",
  },
] as const;

export const PRIMARY_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Destinations", href: "/destinations", hasDropdown: true },
  { label: "Cost Estimator", href: "/cost-estimator" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
] as const;
