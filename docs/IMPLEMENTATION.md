# Khan Constructions — Implementation Documentation

## Phase 1 (Scroll-Controlled Hero)
- Pinned `400vh` HTML5 Canvas 2D hero driven by GSAP ScrollTrigger + Lenis smooth scrolling on a single coordinated `gsap.ticker` clock.
- 240 validated WebP frames (`1280 × 720`, `26.84 MB` total) extracted safely from both ZIP archives with UTF-8 BOM stripped from `manifest.json`.
- Progressive loader with bounded decoded-frame caching (`18` desktop / `8` mobile), `ImageBitmap.close()` disposal, request deduplication, concurrency cap, retries, and direction-aware prefetching.
- Calibrated piecewise-linear scroll mapping: Foundation (`0–15%` → `1–22`), Structure (`15–57%` → `22–133`), Finishing (`57–83%` → `133–198`), Completion (`83–100%` → `198–240`).
- Mobile/portrait tablet (`< 1024px`) uncropped `16:9` canvas stage + `prefers-reduced-motion` static fallback.

## Phase 2 (Complete Website Sections)
Five primary header navigation items are live sections with `IntersectionObserver` scroll-spy and `scroll-mt` offset for the sticky header (`Home`, `Services`, `Projects`, `About`, `Contact`). The `Our Process` section (`#our-process`) was removed cleanly per owner request (including its component, data file, nav links, and scroll-spy mapping).

1. **Services (`#services` — `src/sections/ServicesSection.tsx`, `src/data/services.ts`)**
   - All **26 canonical services** remain available with hairline architectural borders, Lucide icons, concise factual scope summaries, and direct per-service WhatsApp links + `"Request Inquiry"` buttons that pre-select the service inside the Contact composer.
   - Underline category filter tabs: `All Services (26)`, `Structural & Building (7)`, `Finishing & Interiors (7)`, `Planning & Estimation (5)`, `Site & Quality Control (7)`, plus `Repair & Restoration (10)`.
   - A seven-group browser preserves the existing service mappings and stable IDs. The repair group uses nested, keyboard-accessible accordions for progressive disclosure rather than a long card grid.
   - All **67 repair records** remain in five subcategories (`18 / 16 / 10 / 13 / 10`). Ten general repair capabilities are publicly confirmed; **57 unverified specialist records remain internal drafts**. No repair photographs or fabricated before/after comparisons are used.
2. **Projects / Real Portfolio (`#projects` — `src/sections/ProjectsShowcaseSection.tsx`, `src/data/portfolio.ts`)**
   - Verified track record strip (`30+ Years`, `500+`, `Latur, Maharashtra`) — zero invented client names or unverified reviews.
   - Selected Works contains **13 genuine, owner-supplied construction photographs**: **Completed Buildings (1)**, **RCC & Structural Work (5)**, and **Interior & Finishing (7)**. Full JPG and optimized WebP assets live in `public/assets/portfolio/`; exact duplicates, near-duplicate angles, third-party branded images, ongoing-stage shots, and 3D renders are excluded. Underline filter tabs, transparent category badges, and a keyboard-accessible uncropped lightbox modal (`Escape`, `ArrowLeft`, `ArrowRight`) remain available.
4. **About (`#about` — `src/sections/AboutSection.tsx`)**
   - Real studio portrait of **Ismail Khan** (`public/assets/founder/ismail-khan.jpg`, `96.8 KB`, optimized from the uploaded root PNG) framed with bronze corner accents (`object-cover object-top`), `30+` badge, `Construction Contractor`, `Teli Galli, Latur, Maharashtra, India`, and `+91 9730785397`.
   - Grounded narrative and 4 execution pillars derived strictly from the verified services list.
5. **Contact & Inquiry Composer (`#contact` — `src/components/ContactCTA.tsx`)**
   - Verified Call (`tel:+919730785397`) and WhatsApp CTA buttons plus client-side **WhatsApp Inquiry Draft Composer** (name, site location, service dropdown covering all 26 canonical services plus confirmed repair options, brief scope notes → live `wa.me/919730785397?text=...` URL + Copy Draft button). Zero fake server-side form submission.
   - Full architectural footer with quick section navigation and illustrative-concept disclosure.

## Subtle Reveal Animations
- `src/hooks/useScrollReveal.ts` + `.kc-reveal` CSS classes fade sections in softly on scroll using `IntersectionObserver`. Automatically renders content immediately visible if `prefers-reduced-motion: reduce` is enabled or `IntersectionObserver` is unavailable.

## Phase 3 (Finishing, Accessibility & Launch Polish)
- **SEO & Social Preview (`index.html`, `public/robots.txt`):** Added Open Graph/Twitter metadata using the canonical GitHub Pages URL, scoped robots/sitemap guidance, and verified `GeneralContractor` JSON-LD with confirmed public repair offers (strictly verified facts: `Khan Constructions`, `Ismail Khan`, `+91 9730785397`, `Teli Galli, Latur, Maharashtra, India` — zero invented ratings, URLs, or hours).
- **Real Build Progression Strip (`src/sections/ProjectsShowcaseSection.tsx`):** Highlights the exact same residence across three real site stages (`Brickwork & Scaffolding` → `Exterior Plaster & Jaali` → `Louver & Textured Finish`), opening directly in the lightbox even from another active filter tab.
- **Lightbox & Drawer Accessibility (`ProjectsShowcaseSection.tsx`, `Header.tsx`):** Added body scroll lock while modals/mobile drawer are open, lightbox focus restoration on close, keyboard shortcut hint (`← / → · Esc`), and quick Call/WhatsApp links inside the mobile menu.
- **Sticky Mobile Quick-Action Bar (`src/components/MobileActionBar.tsx`):** Safe-area-aware mobile-only (`md:hidden`) `Call Now` / `WhatsApp` bar that appears after scrolling past the hero and hides cleanly when `#contact` is in view, paired with bottom clearance in the footer.
- **Inquiry Composer Polish (`src/components/ContactCTA.tsx`):** Custom chevron `<select>` styling, clipboard fallback (`execCommand('copy')`), and `aria-live="polite"` copy feedback.
- **UI Hygiene:** Added dark/bronze scrollbar tokens (`src/styles/tokens.css`) and removed unused `CONCEPT_GALLERY_FRAMES` dead code from `src/data/processPhases.ts`.


## Repair & Restoration Integration (`2026-12-21`)
- Public heading: **Complete Building Repair & Structural Rehabilitation**; short heading: **Building Repair & Restoration**; tagline: **Restore. Repair. Rebuild.**
- `RepairServicesAccordion` provides nested group/subcategory/item controls with `aria-expanded`, `aria-controls`, labelled regions, inert closed panels, visible focus states, and reduced-motion-safe GSAP reveals.
- `Discuss Your Repair Project` pre-selects the repair category in the existing contact composer. Direct WhatsApp links use `919730785397` and encoded messages containing both the selected repair subcategory and service where applicable.
- Repair presentation is intentionally text-focused. The existing 13-photo Selected Works gallery and all canonical service imagery are unchanged.
- Production metadata, `llms.txt`, prerender checks, JSON-LD, sitemap, and repository-scoped robots guidance include only confirmed public repair capabilities; no localhost or invented custom domain is used.
