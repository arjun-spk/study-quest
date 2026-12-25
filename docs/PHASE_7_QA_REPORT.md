# Study Quest — Final Phase 7 QA & Pre-Launch Report

Date: 2026-12-24  
Scope: SRS v2.0 + Approved Updates (5 Destinations: Australia, New Zealand, UK, USA, Europe · 24 Cities · 14 Primary Pages · Interactive Cost Estimator · Validated Appointment Enquiry)

---

## 1. Features Tested & Verified

- **14 Primary Pages + SEO Routes:** `/`, `/about`, `/services`, `/destinations`, `/destinations/australia`, `/destinations/new-zealand`, `/destinations/united-kingdom`, `/destinations/united-states`, `/destinations/europe`, `/cost-estimator`, `/resources`, `/gallery`, `/book-appointment`, `/contact`, plus `/sitemap.xml`, `/robots.txt`, `/icon.png`, `/apple-icon.png`, and branded `/_not-found`.
- **Homepage & 3D Experience:**
  - High-contrast Deep Navy Hero with 5-tab interactive destination preview (`AU`, `NZ`, `GB`, `US`, `EU`) using real photographs (`Aus.jpeg`, `NZ.jpeg`, `UK.jpeg`, `US.jpeg`, `EU.jpeg`).
  - **Why Choose Study Quest** section with lightweight interactive 3D Canvas Dotted Globe (`InteractiveGlobeCanvas`) connecting Chitwan, Nepal to all 5 global destinations, with `IntersectionObserver` off-screen pause and `prefers-reduced-motion` static fallback.
  - Scroll-drawn **Consultation Journey** timeline (`01`–`04`), split editorial Services, asymmetric Gallery collage, and Estimator preview.
- **Student Living Cost Estimator (`/cost-estimator`):**
  - 5 destinations / 24 cities including Europe regional Country → City flow (Germany, France, Finland, Ireland).
  - Accommodation (`City Centre` vs `Outside Centre`), Transportation (`Public`, `Personal`, `Walking/Cycling`, `Mixed`), Living Style Presets (`Budget`, `Balanced`, `Comfort`), Horizon switcher (`Monthly`, `Semester 6m`, `Annual 12m`), synchronized SVG Donut Chart, Side-by-Side City Comparison in NPR, Copy Summary, Print, and Reset.
- **Appointment Enquiry (`/book-appointment` + `POST /api/enquiry`):**
  - Client & server Zod validation, double-submit ref guard, honeypot (`website`), IP rate limiting, Resend (preferred) + SMTP (`nodemailer`) server-only delivery, `HTTP 500` on missing config/delivery failure (never fakes success), and explicit non-auto-confirmation disclaimer.
- **Official Branding & Contact:**
  - `public/images/logo.png` in navbar, footer white container, loader, and browser tab favicon.
  - Address: `Chitwan, Bharatpur-1, Sahid Chowk`, Phones: `056-590772` & `985501453`.
  - Socials: Facebook (`studyquesteducation`), Instagram (`studyquestchitwan`), TikTok (`@studyquest_education`).

---

## 2. Bugs Discovered & Fixed During QA

1. **ESLint scanning nested `study-quest/.next/` build folder:** Excluded `study-quest/**` in `eslint.config.mjs` so `npm.cmd run lint` passes cleanly with 0 errors.
2. **Mobile LAN dev blocking (`192.168.100.237`):** Added `allowedDevOrigins` in `next.config.ts` and `DEFAULT_VIEWPORT.amount: "some"` in `src/lib/animation/presets.ts` so mobile devices load all JS, fonts, and scroll reveals cleanly.
3. **Methodology section removal:** Removed the Calculation Methodology block from `/cost-estimator` per owner feedback.
4. **Rapid double-submit protection:** Added `isSubmittingRef` guard in `AppointmentForm.tsx` alongside the disabled submit state.

---

## 3. Performance, Security & Accessibility

- **Performance:** Lightweight HTML5 Canvas 3D Globe (~4 KB) instead of heavy Three.js (~600 KB), paused automatically when off-screen via `IntersectionObserver`; `next/image` optimization on all destination photos; 6-hour server-side FX rate caching in `/api/rates`.
- **Security:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` headers configured in `next.config.ts`; zero `NEXT_PUBLIC_*` secrets; zero `dangerouslySetInnerHTML`/`eval` calls in `src/`.
- **Accessibility:** `Skip to main content` link in `Navbar.tsx`, keyboard-accessible dropdowns/accordions/lightbox (`Esc`, `ArrowLeft`/`ArrowRight`), visible `:focus-visible` outlines, and full `prefers-reduced-motion` support.

---

## 4. Static & Live Verification Results

| Check | Result |
| --- | --- |
| `npx.cmd tsc --noEmit` | **Passed** (0 errors) |
| `npm.cmd run lint` | **Passed** (0 errors, 0 warnings) |
| `npm.cmd run build` | **Passed** (`22/22` routes built cleanly) |
| Live HTTP route checks (`/`, all 14 pages, `sitemap.xml`, `robots.txt`) | **Passed** (`200 OK` on all routes, `404` on unknown route) |
| `GET /api/rates` | **Passed** (`200 OK` with live FX / graceful cached NPR fallback) |
| `POST /api/enquiry` validation & honeypot | **Passed** (`400` with Zod `fieldErrors` / `"Spam detected."`) |
| Interactive Chrome DevTools browser attach | **Not attached** (`DevToolsActivePort` not enabled on host Chrome) |

---

## 5. Remaining Items / Notes for Phase 8 (Deployment & Handover)

1. **Interactive Browser Check:** Once Chrome remote debugging is enabled (or by clicking through `http://localhost:3000` directly), visually spot-check mobile/desktop interactions in Chrome.
2. **Live Email Test:** Submit one test enquiry on `/book-appointment` with your `.env.local` `RESEND_API_KEY` or `SMTP_*` + `ENQUIRY_RECEIVER_EMAIL` active to confirm inbox delivery.
3. **Content/Assets Pending from Management:** Official Gallery photos (`src/data/gallery.ts`), verified city living-cost baselines (`src/data/estimator.ts`), and confirmation of the 9-digit mobile number `985501453`.

**Phase 7 Verdict:** **Ready for Phase 8 (Production Deployment & Handover)** pending your final visual check at `http://localhost:3000`.
