# Implementation Roadmap & Phases

This document details the step-by-step phased execution plan for the Mehendi Artist website. Each phase has a clear objective, concrete deliverables, and strict exit criteria that must be satisfied before proceeding to the next phase.

---

## Overview of Phases
1. **Phase 1: Project Foundation** — 🟢 Completed
2. **Phase 2: Content & Assets** — 🟢 Completed
3. **Phase 3: Design System & Styling** — 🟢 Completed
4. **Phase 4: Layout & Navigation** — 🟢 Completed
5. **Phase 5: Hero & Home Page Assembly** — 🟢 Completed
6. **Phase 6: Photo-First Gallery & Lightbox** — 🟢 Completed
7. **Phase 7: Services, About & Contact Sections** — 🟢 Completed
8. **Phase 8: Responsive Polish & Innovation** — 🟢 Completed
9. **Phase 9: SEO & Performance Optimization** — 🟢 Completed
10. **Phase 10: Vercel Deployment & Live Verification** — 🟢 Completed
11. **Phase 11: Post-Launch Enhancements (V2) & Documentation** — 🟢 Completed

---

## Phase 1: Project Foundation
- **Goal**: Initialize a clean, robust Next.js application with TypeScript, Tailwind CSS, and essential repository configuration.
- **Tasks**:
  1. Initialize Next.js with App Router, TypeScript, and ESLint.
  2. Set up Tailwind CSS configuration.
  3. Configure absolute path aliases (`@/*` mapping to `./src/*`) in `tsconfig.json`.
  4. Establish basic folder scaffolding (`src/components/`, `src/data/`, `src/types/`, `src/lib/`, `public/images/`).
  5. Verify initial dev server runs cleanly with zero warnings.
- **Deliverables**: Working Next.js project skeleton with clean compile output.
- **Exit Criteria (Must complete before Phase 2)**:
  - `npm run dev` starts successfully on local port without errors.
  - Project builds cleanly with `npm run build`.

---

## Phase 2: Content & Assets Preparation
- **Goal**: Gather and structure all artist data, authentic mehendi photography, and copywriting.
- **Tasks**:
  1. Create typed data models in `src/types/index.ts` (`GalleryItem`, `ServicePackage`, `Testimonial`, `ArtistProfile`).
  2. Create `src/data/artistProfile.ts` with real/placeholder details (name, contact numbers, Instagram, location, experience stats, organic henna pledge).
  3. Create `src/data/galleryData.ts` with categorized photo objects (Bridal, Arabic, Traditional, Minimal).
  4. Create `src/data/servicesData.ts` with transparent package tiers and pre-filled WhatsApp templates.
  5. Create `src/data/testimonialsData.ts` with bride reviews and ratings.
  6. Place high-quality, authentic mehendi images in `public/images/` and social preview asset `og-cover.jpg`.
- **Deliverables**: Fully populated, type-safe data files and categorized image assets in `public/images/`.
- **Exit Criteria (Must complete before Phase 3)**:
  - All TypeScript data files pass type checks without errors.
  - All referenced image paths in `src/data/` exist in `public/images/`.

---

## Phase 3: Design System & Styling Tokens
- **Goal**: Implement the warm, handcrafted, bridal aesthetic tokens in Tailwind CSS and global styling.
- **Tasks**:
  1. Configure custom color palette in `tailwind.config.ts`:
     - Ivory background: `#FFF8EF`
     - Soft cream: `#F7EBDD`
     - Warm beige surface: `#F1DEC8`
     - Deep brown text: `#2F1A12`
     - Muted brown: `#6E4A3A`
     - Henna brown primary: `#8A3F24`
     - Deep maroon secondary: `#7A1F2B`
     - Muted gold accent: `#C79A45`
     - Olive highlight: `#6F7A3A`
  2. Configure Google Fonts (`Cormorant Garamond` for editorial headings, `Manrope` for readable body text) via `next/font/google` in `layout.tsx`.
  3. Build reusable atomic UI components in `src/components/ui/`:
     - `Button.tsx` (primary henna, outline gold, WhatsApp green/luxury styles)
     - `Badge.tsx` (tags for "Bridal Favorite", "100% Organic", "Most Loved")
     - `SectionHeading.tsx` (elegant serif titles with ornamental Indian floral motif divider)
  4. Write `src/lib/utils.ts` with `buildWhatsAppUrl()` function.
- **Deliverables**: Global styles, font bindings, design tokens, and atomic UI components.
- **Exit Criteria (Must complete before Phase 4)**:
  - Custom colors and typography render accurately on a test component.
  - Buttons and badges have tactile hover and active states.

---

## Phase 4: Layout & Global Navigation
- **Goal**: Create the header, footer, and mobile-first navigation shell.
- **Tasks**:
  1. Build `Header.tsx`:
     - Artist brand emblem / monogram
     - Desktop navigation links (Gallery, Services, About, Reviews, Contact)
     - Mobile hamburger toggle and slide-over navigation drawer
     - Direct "Book on WhatsApp" header button
  2. Build `Footer.tsx`:
     - Warm farewell statement, location summary, Instagram and Phone links, copyright.
  3. Build `FloatingWhatsApp.tsx`:
     - Sticky bottom-right pill on desktop, fixed bottom quick-action bar on mobile screens.
  4. Assemble global structure in `src/app/layout.tsx`.
- **Deliverables**: Persistent, responsive navigation, sticky contact triggers, and footer.
- **Exit Criteria (Must complete before Phase 5)**:
  - Mobile menu opens and closes smoothly without layout shifting.
  - Floating WhatsApp button stays anchored properly across scroll positions on mobile and desktop.

---

## Phase 5: Hero Section & Home Page Assembly
- **Goal**: Construct an unforgettable first impression that immediately communicates artistry, location, and booking ease.
- **Tasks**:
  1. Build `HeroSection.tsx`:
     - Artisanal welcome tagline (*"Handcrafted Bridal & Occasion Mehendi"*)
     - Artist name and service location badge (e.g., *"Serving Jaipur & Destination Weddings"*)
     - High-impact bridal mehendi showcase image with subtle gold border
     - Experience highlights (e.g., *"8+ Years Experience"*, *"500+ Brides Adorned"*, *"100% Organic Henna"*)
     - Primary CTA button *"Book via WhatsApp"* + Secondary CTA *"View Gallery"*
  2. Mount hero onto `src/app/page.tsx` with smooth section anchors.
- **Deliverables**: Stunning, responsive hero section.
- **Exit Criteria (Must complete before Phase 6)**:
  - Hero image loads immediately with high priority (`priority={true}`).
  - Both CTA buttons trigger their intended actions smoothly.

---

## Phase 6: Photo-First Gallery & Lightbox
- **Goal**: Deliver a curated, touch-optimized visual showcase of the artist's work.
- **Tasks**:
  1. Build `GalleryFilter.tsx` with category pills: *All, Bridal, Arabic / Modern, Traditional, Minimal / Festive*.
  2. Build `GalleryCard.tsx` with image aspect ratio containers, subtle zoom-on-hover, and caption overlay.
  3. Build `LightboxModal.tsx` allowing visitors to tap any image and view it full-screen with:
     - High-res image display
     - Next / Previous buttons
     - Keyboard navigation (Escape, ArrowLeft, ArrowRight)
     - Direct *"Inquire about this design on WhatsApp"* action inside the lightbox
  4. Build `GallerySection.tsx` combining filter state and responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop).
- **Deliverables**: Interactive, filterable gallery with full-screen lightbox.
- **Exit Criteria (Must complete before Phase 7)**:
  - Category filtering works seamlessly without page reloads.
  - Lightbox opens cleanly, locks background scroll, and closes reliably on mobile tap or desktop keypress.

---

## Phase 7: Services, About & Contact Sections
- **Goal**: Clearly outline offerings, establish deep trust, and provide effortless contact pathways.
- **Tasks**:
  1. Build `ServicesSection.tsx`:
     - Bridal Signature Packages (Royal Full Hand, Classic Bridal, Minimalist Bridal)
     - Sangeet & Family Guest Packages (Hourly rate / per hand)
     - Occasion & Festival Packages (Karwa Chauth, Eid, Baby Shower)
     - Package inclusions: Organic homemade cones, aftercare sealants, application timeline
     - "Book this Package" button linking directly to WhatsApp with pre-filled package name
  2. Build `AboutSection.tsx`:
     - Artist photo and personal story
     - The "100% Organic Henna Promise" trust badge card (Triple-sifted Sojat henna, natural eucalyptus and tea tree essential oils, zero chemicals/PPD)
     - Care and stain development guide (how to achieve dark mahogany color)
  3. Build `TestimonialsSection.tsx`:
     - Cards featuring real bride reviews, event dates, and 5-star ratings
  4. Build `ContactSection.tsx`:
     - Direct WhatsApp booking button
     - Phone call dialer (`tel:`)
     - Instagram handle link
     - Location, travel policy for destination weddings, and response time promise
- **Deliverables**: Fully assembled Services, About, Reviews, and Contact sections on the main page.
- **Exit Criteria (Must complete before Phase 8)**:
  - Every "Inquire" button generates the correct customized WhatsApp URL.
  - Phone and Instagram links trigger correctly on physical devices.

---

## Phase 8: Responsive Polish & Accessibility (a11y)
- **Goal**: Ensure the experience is flawless across various mobile viewports and accessible to all users.
- **Tasks**:
  1. Test and refine layouts on small screens (iPhone SE 375px, iPhone 14/15 393px, Samsung Galaxy, iPad, and desktop).
  2. Ensure all interactive tap targets meet or exceed `44px × 44px`.
  3. Verify color contrast ratios against WCAG 2.1 AA (Deep brown `#2F1A12` on Ivory `#FFF8EF`).
  4. Add descriptive `aria-label` attributes to icon-only buttons and modal controls.
  5. Audit keyboard navigation flow (Tab index, focus outlines, modal trap).
  6. Create warm, branded 404 page in `src/app/not-found.tsx`.
- **Deliverables**: Polished, accessible, cross-device tested user experience.
- **Exit Criteria (Must complete before Phase 9)**:
  - Zero horizontal overflow or cut-off text on 360px+ screens.
  - Zero accessibility violations in automated a11y checks.

---

## Phase 9: SEO & Performance Optimization
- **Goal**: Maximize search visibility for local mehendi queries and optimize page speed over cellular connections.
- **Tasks**:
  1. Configure dynamic metadata in `src/app/layout.tsx` (title, description, keywords, OpenGraph, Twitter card).
  2. Place optimized `og-cover.jpg` (1200x630px) in `public/images/` and verify WhatsApp link preview card rendering.
  3. Embed `JSON-LD` structured data schema (`LocalBusiness` / `BeautySalon`) for Google rich search results.
  4. Create `public/robots.txt` and `src/app/sitemap.ts`.
  5. Audit images with `next/image` attributes (`sizes`, `priority`, format WebP/AVIF).
  6. Run production build check (`npm run build`) and test bundle sizes.
- **Deliverables**: Production-grade SEO tags, rich social cards, and high-performance bundle.
- **Exit Criteria (Must complete before Phase 10)**:
  - Lighthouse performance score ≥ 90 on mobile.
  - Social share metadata validated and ready for WhatsApp previews.

---

## Phase 10: Vercel Deployment & Live Verification
- **Goal**: Publish the production site on Vercel with custom domain / vanity URL.
- **Tasks**:
  1. Commit all files to GitHub repository.
  2. Connect repository to Vercel.
  3. Configure production build settings and deploy.
  4. Test live website on actual physical mobile devices (iOS Safari, Android Chrome).
  5. Test WhatsApp booking flow directly on a real phone to confirm the message pre-fills properly.
  6. Test phone call link and Instagram link.
- **Deliverables**: Live, publicly accessible website URL.
- **Exit Criteria (Must complete before Phase 11)**:
  - Live site loads over HTTPS without errors.
  - WhatsApp button opens WhatsApp app on mobile with pre-filled message intact.

---

## Phase 11: Post-Launch Enhancements (Future V2 - Optional)
- **Goal**: Potential improvements to explore *only after* Version 1 is live and actively generating bookings:
  - Multi-language support (English, Hindi, regional languages)
  - Interactive stain color timeline slider (12 hours, 24 hours, 48 hours stain development)
  - Instagram live feed embed (curated or via light widget)
  - Customer review submission form (static or lightweight form service)
  - Printable mehendi care card PDF download
