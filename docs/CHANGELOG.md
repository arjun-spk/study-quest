# Study Quest — Change Log

## v2.1 — Approved Scope Updates (Phase 1 Finalization & Phase 2 Entry)

Date: 2026-12-22

### Change Request 01 — Replace Canada with Europe
- **Removed:** Canada as an active primary study destination.
- **Added:** **Europe** as a regional study destination covering four initial countries with country-then-city selection for the Student Living Cost Estimator:
  - **Germany** (`EUR`): Berlin, Munich
  - **France** (`EUR`): Paris, Lyon
  - **Finland** (`EUR`): Helsinki, Tampere
  - **Ireland** (`EUR`): Dublin, Cork
- **Currency Modeling:** Country-level currency codes (`AUD`, `GBP`, `USD`, `EUR`) are attached per country rather than assumed uniformly across Europe.
- **Impacted Areas:** TypeScript domain types (`src/types/index.ts`), destination & route config (`src/lib/brand.ts`), navigation dropdowns, homepage destination explorer, estimator preview, footer links, SEO metadata, placeholder routes (`/destinations/europe`), and documentation.
- **Data Policy:** No living cost figures are fabricated; sample/preview values remain explicitly labelled as illustrative placeholders pending verified figures.

### Change Request 02 — Add Dedicated Gallery Page
- **Added:** Primary page **Gallery** (`/gallery`), expanding the site structure from **12** to **13** approved pages.
- **Categories:** Events, Student Achievements, University Visits, Consultancy Activities, Workshops & Seminars, Office, Educational Exhibitions.
- **Implemented Features (Phase 2):**
  - Visually engaging Gallery hero & responsive masonry/grid layout.
  - Smooth animated category filtering.
  - Hover zoom, titles, and category badges.
  - Accessible full-screen lightbox with previous/next buttons, keyboard arrow navigation, `Escape` to close, and touch-friendly controls.
  - Loading and empty states.
  - Structured data array in `src/data/gallery.ts` ready for future optional Admin Edition management.
- **Asset Policy:** Clearly labelled placeholder visual cards are used until Study Quest supplies official photographs. No stock photos are misrepresented as actual Study Quest events or student achievements. No public image upload feature is included.

### Change Request 03 — Add New Zealand, Real Destination Imagery & Official Contact Info
- **Added Destination:** **New Zealand (`NZ`, `NZD`)** covering Auckland, Wellington, Christchurch, and Dunedin — expanding the website to **5 primary study destinations** and **14 primary pages** (`/destinations/new-zealand`).
- **Official Assets Wired:** Integrated `public/images/logo.png` plus real destination photographs (`Aus.jpeg`, `NZ.jpeg`, `UK.jpeg`, `US.jpeg`, `EU.jpeg`) via Next.js `<Image>`.
- **Official Contact & Socials:** Updated to **Chitwan, Bharatpur-1, Sahid Chowk**, phones **056-590772** and **985501453**, removed **LinkedIn**, and added **TikTok**.
- **Design & Typography Upgrade:** Paired **Plus Jakarta Sans** display headings with **Inter** body typography, upgraded the 5-destination Bento grid, added interactive accommodation & transportation lifestyle controls to the homepage Estimator Preview (still clearly labelled illustrative until Phase 4).
