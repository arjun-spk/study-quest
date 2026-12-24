# Study Quest — Requirements, Branding & Updated Scope Baseline (SRS v2.0 + v2.1 Changes)

> **Source of Truth:** Study Quest — Software Requirements Specification (Version 2.0) + Approved Change Requests 01 & 02
> **Organization:** Study Quest (Nepal)
> **Brand Theme:** Blue & White (Logo-Matched)

---

## 1. Approved Scope Changes (See `docs/CHANGELOG.md`)

1. **Change Request 01 — Replace Canada with Europe:**
   - Primary destinations are now **Australia**, **United Kingdom**, **United States**, and **Europe** (regional destination).
   - Initial Europe hierarchy: **Germany** (Berlin, Munich), **France** (Paris, Lyon), **Finland** (Helsinki, Tampere), **Ireland** (Dublin, Cork) — each carrying its own country currency (`EUR` for these four).
   - **Canada** is removed as an active destination.
2. **Change Request 02 — Add Gallery Page:**
   - The approved website structure expands from **12 pages to 13 primary pages** with the addition of `/gallery`.
   - Placeholder visual assets are clearly identified until official photographs are supplied.

---

## 2. Updated Website Structure (13 Primary Pages)

| No. | Page Title | Route | Status |
| --- | --- | --- | --- |
| 01 | Home | `/` | Phase 2 Implemented |
| 02 | About Us | `/about` | Phase 3 (Route Placeholder Active) |
| 03 | Our Services | `/services` | Phase 3 (Route Placeholder Active) |
| 04 | Study Destinations | `/destinations` | Phase 3 (Route Placeholder Active) |
| 05 | Australia | `/destinations/australia` | Phase 3 (Route Placeholder Active) |
| 06 | United Kingdom | `/destinations/united-kingdom` | Phase 3 (Route Placeholder Active) |
| 07 | United States | `/destinations/united-states` | Phase 3 (Route Placeholder Active) |
| 08 | Europe | `/destinations/europe` | Phase 3 (Route Placeholder Active) |
| 09 | Cost Estimator | `/cost-estimator` | Phase 4 (Illustrative Preview on Home) |
| 10 | Student Resources | `/resources` | Phase 3 (Route Placeholder Active) |
| 11 | Gallery | `/gallery` | Phase 2 Implemented (Placeholder Assets) |
| 12 | Book an Appointment | `/book-appointment` | Phase 5 (Route Placeholder Active) |
| 13 | Contact Us | `/contact` | Phase 3 (Route Placeholder Active) |

---

## 3. Updated Destination & Estimator Hierarchy

- **Australia (`AUD`):** Sydney, Melbourne, Brisbane, Perth
- **United Kingdom (`GBP`):** London, Manchester, Birmingham, Edinburgh
- **United States (`USD`):** New York, Boston, Chicago, Austin
- **Europe (Regional — Country → City):**
  - **Germany (`EUR`):** Berlin, Munich
  - **France (`EUR`):** Paris, Lyon
  - **Finland (`EUR`):** Helsinki, Tampere
  - **Ireland (`EUR`):** Dublin, Cork

*(Note: All living cost figures displayed prior to Phase 4 verification are illustrative placeholder data.)*

---

## 4. Brand Identity & Design Tokens (Blue & White)

| Role | Color Name | Hex Code | Tailwind Token | Usage |
| --- | --- | --- | --- | --- |
| Primary Dark | Deep Navy Blue | `#0B1F3A` | `sq-navy` | Headings, wordmark, dark footer, table headers |
| Primary Brand | Academic Royal Blue | `#145DA0` | `sq-royal` | Primary buttons, active nav states, links, rules |
| Interactive | Bright Cobalt Blue | `#1E73BE` | `sq-cobalt` | Hover states, highlights, estimator controls |
| Surface Tint | Ice Blue | `#E8F1FA` | `sq-ice` | Soft badges, active rows, secondary surfaces |
| Section Tint | Mist White | `#F4F8FC` | `sq-mist` | Alternating sections, callout panels |
| Base Canvas | Pure White | `#FFFFFF` | `sq-white` | Main canvas and cards |
| Micro-Accent | Logo Crimson Red | `#D61C1C` | `sq-crimson` | Form validation errors & minimal indicator dots only |

---

## 5. Animation Architecture

- **Framer Motion (`framer-motion`):** UI transitions, scroll reveals, hover elevation, gallery filtering, lightbox, dropdowns, mobile drawer, counters.
- **GSAP + ScrollTrigger (`gsap`):** Lazy-loaded client utility (`src/lib/animation/gsap.ts`) for coordinated timelines & ScrollTrigger sequences.
- **Lenis (`lenis`):** Smooth scrolling via `MotionProvider`, automatically disabled when `prefers-reduced-motion: reduce`.
- **CSS / SVG:** Lightweight animated gradients, dotted world-map motifs, and line patterns (`AnimatedBackground`).

---

## 6. Execution Roadmap

- [x] **Phase 1:** Requirements analysis, branding finalization, scope updates (Europe & Gallery), project setup & motion foundation
- [x] **Phase 2:** Public layout shell (sticky navbar, dropdowns, mobile drawer, deep navy footer), animated background system, premium homepage, and Gallery page with lightbox
- [ ] **Phase 3:** Full content & editorial pages (About, Services, Destinations overview, Australia/UK/USA/Europe guides, Resources, Contact)
- [ ] **Phase 4:** Full interactive Student Living Cost Estimator (verified city data, country→city Europe flow, FX API + cached fallback)
- [ ] **Phase 5:** Appointment enquiry form, Zod validation, spam protection & email delivery
- [ ] **Phase 6:** Optional Admin Edition dashboard (only if approved)
- [ ] **Phase 7:** QA testing (responsiveness, accessibility, links, FX fallback, email delivery, security)
- [ ] **Phase 8:** Production deployment, handover & documentation
