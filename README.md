# Study Quest — Website & Student Living Cost Estimator

Built according to **Study Quest SRS Version 2.0** + approved scope updates (Blue & White logo-matched theme).

## Current Status
- **Phase 1 Complete:** Requirements analysis, branding finalization, project setup, and reusable motion foundation.
- **Phase 2 Complete:** Sticky responsive navbar (`logo.png` + dropdown + mobile drawer), deep navy footer (Chitwan address, `056-590772` & `985501453`, Facebook/Instagram/TikTok), favicon, animated backgrounds, public-facing homepage (5 real destination photos + scroll-animated timeline), and Gallery page with lightbox.
- **Phase 3 Complete:** Editorial pages for About Us, Our Services, Destinations overview, Australia, New Zealand, UK, USA, Europe (Germany, France, Finland, Ireland), Student Resources (interactive checklist + FAQs), Contact Us, branded 404, `sitemap.xml`, and `robots.txt`.
- **Phase 4 Complete:** Interactive **Student Living Cost Estimator** (`/cost-estimator`) covering 5 destinations and **24 cities**, Europe country→city flow, lifestyle presets (`Budget`/`Balanced`/`Comfort`), time horizon switcher (`Monthly`/`Semester`/`Annual`), interactive SVG donut chart, side-by-side city comparison in NPR, copy/print/reset controls, and `/api/rates` FX endpoint with caching & fallback.
- **Phase 5 Complete:** Validated **Appointment Enquiry** integration (`/book-appointment` + `POST /api/enquiry`) with shared Zod schema (client & server), honeypot spam protection, IP rate limiting, Resend + SMTP (`nodemailer`) email delivery, honest error handling (`HTTP 500` on missing config/delivery failure), and explicit non-auto-confirmation notice.
- **Phase 7 Complete:** Full QA & verification pass — security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), link & secret hygiene audits, live HTTP checks across all 14 primary pages + SEO routes, `/api/rates` offline fallback verification, `/api/enquiry` validation & honeypot checks, and clean `tsc` / `eslint` / `next build`. See [docs/PHASE_7_QA_REPORT.md](./docs/PHASE_7_QA_REPORT.md).

## Environment Setup for Phase 5
Copy `.env.example` to `.env.local` and supply:
```env
RESEND_API_KEY=your_resend_api_key
ENQUIRY_FROM_EMAIL=no-reply@yourdomain.com
ENQUIRY_TO_EMAIL=info@studyquest.com.np
```

## 14 Primary Routes (All Implemented)
1. `/` — Home
2. `/about` — About Us
3. `/services` — Our Services
4. `/destinations` — Study Destinations Overview
5. `/destinations/australia` — Australia (`AUD`)
6. `/destinations/new-zealand` — New Zealand (`NZD`)
7. `/destinations/united-kingdom` — United Kingdom (`GBP`)
8. `/destinations/united-states` — United States (`USD`)
9. `/destinations/europe` — Europe Regional: Germany, France, Finland, Ireland (`EUR`)
10. `/cost-estimator` — Interactive Cost Estimator (`Live` + `/api/rates`)
11. `/resources` — Student Resources
12. `/gallery` — Gallery with filters & lightbox
13. `/book-appointment` — Appointment Enquiry Form (`Live` + `/api/enquiry`)
14. `/contact` — Contact Us

## Commands
```bash
npm install
npm run dev
npm run lint
npm run build
```

## Next Phase
**Phase 6 (Optional):** Admin Edition dashboard (only if approved), or skip straight to **Phase 7: Testing & QA** and **Phase 8: Production Deployment & Handover**.
