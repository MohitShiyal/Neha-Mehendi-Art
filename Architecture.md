# Architecture & Technical Design

## 1. Recommended Technology Stack

| Layer | Technology | Version / Choice | Rationale |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | v14 / v15 | Modern React framework with native Static Site Generation (SSG), automatic image optimization, and first-class SEO metadata handling. |
| **Language** | TypeScript | v5+ | Strict type safety for design data models (gallery items, services, testimonials) ensuring zero runtime missing-field bugs. |
| **Styling** | Tailwind CSS | v3.4+ / v4 | Highly customizable design tokens, utility classes matching our bespoke warm color palette, zero CSS runtime overhead, mobile-first responsive utilities. |
| **Fonts** | `next/font/google` | Cormorant Garamond & Manrope | Zero layout shift, self-hosted at build time without external network requests to Google servers. |
| **Icons** | Lucide React | Latest | Clean, lightweight SVG icons for WhatsApp, Phone, Instagram, Star ratings, and directional chevrons. |
| **Images** | `next/image` | Native Next.js | Automatic conversion to modern WebP/AVIF formats, responsive srcset generation, and blur placeholder generation. |
| **Deployment** | Vercel | Free Tier | Instant automated deployments from GitHub, global edge CDN distribution, automatic SSL certificate, and zero maintenance. |
| **Data Layer** | Local TypeScript Files | Static JSON / TS Objects | 100% deterministic, ultra-fast, zero backend latency, no database to manage or pay for. |

---

## 2. Why This Stack is Simple & Suitable
1. **Zero Database or Server Maintenance**: By storing gallery items, services, and testimonials in typed static data files (`src/data/`), the site operates as a 100% static asset collection distributed across Vercel’s global Edge CDN. There are no databases to crash, no credentials to leak, and no monthly hosting bills.
2. **Instant Loading on Mobile Networks**: Mehendi clients usually browse on mobile phones using 4G/5G cellular data. Next.js Static Site Generation ensures the HTML is pre-rendered at build time, loading instantly with near-zero Time to First Byte (TTFB).
3. **Effortless Content Updates**: Updating photos or prices requires editing a single clean TypeScript file or adding images into the `public/images/` directory—intuitive even for beginners.
4. **First-Class Image Optimization**: Next.js automatically resizes large high-resolution camera photos down to mobile screen dimensions, saving cellular data and preventing slow page lag.

---

## 3. Application Flow Architecture

```mermaid
flowchart TD
    User([Mobile / Desktop Visitor]) -->|Clicks Link on WhatsApp / Instagram| VercelEdge[Vercel Global Edge CDN]
    VercelEdge -->|Serves Pre-rendered HTML & CSS| Browser[Client Web Browser]
    Browser -->|Hydrates React Client Components| InteractiveUI[Interactive Experience]
    
    subgraph Client Experience
        InteractiveUI --> Hero[Hero Showcase & Quick CTA]
        InteractiveUI --> Gallery[Photo-First Filterable Gallery]
        InteractiveUI --> Lightbox[Full-Screen Image Lightbox Modal]
        InteractiveUI --> Services[Services & Package Inclusions]
        InteractiveUI --> Testimonials[Client Reviews & Trust Signals]
        InteractiveUI --> Contact[Contact & Booking Channels]
    end

    Contact -->|Click WhatsApp Button| WALink[Construct Pre-filled WhatsApp URL]
    WALink -->|Opens Mobile WhatsApp App| ArtistChat[Direct Chat with Mehendi Artist]
```

---

## 4. Contact & Booking Flow
Instead of a cold form submission that often gets lost in spam folders, the primary conversion action connects the visitor directly to the artist's WhatsApp.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Visitor / Bride
    participant Web as Mehendi Website
    participant WA as WhatsApp Application
    actor Artist as Mehendi Artist (Aunt)

    Client->>Web: Clicks "Book on WhatsApp" or "Inquire for Package"
    Web->>Web: Encodes message with chosen package or generic inquiry template
    Note over Web: Template: "Hi, I saw your mehendi work on your website. I want to ask about booking for [occasion] on [date]."
    Web->>WA: Opens https://wa.me/[Phone]?text=[EncodedMessage]
    WA->>Artist: Delivers pre-filled message in direct chat
    Artist->>Client: Responds with personal consultation, date confirmation & custom quote
```

---

## 5. Gallery Flow & Interaction

```mermaid
stateDiagram-v2
    [*] --> AllPhotos: Initial Load
    AllPhotos --> FilterSelected: User clicks Category (Bridal / Arabic / Traditional / Minimal)
    FilterSelected --> FilterSelected: Switch Category
    FilterSelected --> LightboxOpen: User taps on an artwork card
    LightboxOpen --> LightboxOpen: Tap Next / Previous / Zoom
    LightboxOpen --> FilterSelected: Close Lightbox (ESC / Close Button / Backdrop Tap)
    LightboxOpen --> WhatsAppInquiry: User taps "Inquire about this design" from Lightbox
```

---

## 6. Suggested Folder Structure

```
MEHENDI/
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── site.webmanifest
│   └── images/
│       ├── og-cover.jpg              # High-res preview image for WhatsApp/social sharing
│       ├── artist-portrait.jpg       # Artist photo for About section
│       ├── hero-bridal.jpg           # Main hero banner artwork
│       ├── patterns/                 # Subtle organic SVG henna motifs
│       └── gallery/
│           ├── bridal-01.jpg
│           ├── bridal-02.jpg
│           ├── arabic-01.jpg
│           ├── traditional-01.jpg
│           └── minimal-01.jpg
├── src/
│   ├── app/
│   │   ├── layout.tsx                # Root layout with fonts, metadata, global header & footer
│   │   ├── page.tsx                  # Single-page assembled presentation
│   │   ├── globals.css               # Tailwind directives and custom color CSS variables
│   │   └── not-found.tsx             # Warm 404 page redirecting back home
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Elegant top navbar with mobile drawer
│   │   │   ├── Footer.tsx            # Warm footer with contact links and copyright
│   │   │   └── FloatingWhatsApp.tsx  # Sticky bottom-right/bottom-bar WhatsApp button
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # Artist branding, location badge, hero visual, main CTA
│   │   │   ├── GallerySection.tsx    # Filter pills + responsive photo grid
│   │   │   ├── ServicesSection.tsx   # Bridal, guest, and festive package cards
│   │   │   ├── AboutSection.tsx      # Aunt's story, artistry philosophy, 100% organic promise
│   │   │   ├── TestimonialsSection.tsx # Authentic client reviews with star ratings
│   │   │   └── ContactSection.tsx    # Direct contact actions, service area map/badge
│   │   ├── gallery/
│   │   │   ├── GalleryCard.tsx       # Individual image preview card with hover styling
│   │   │   ├── GalleryFilter.tsx     # Filter buttons (All, Bridal, Arabic, Traditional, Festive)
│   │   │   └── LightboxModal.tsx     # Fullscreen image viewer with next/prev navigation
│   │   └── ui/
│   │       ├── Button.tsx            # Reusable primary, secondary, and WhatsApp buttons
│   │       ├── SectionHeading.tsx    # Handcrafted serif section titles with ornamental divider
│   │       └── Badge.tsx             # Small tags for "Popular", "Organic", "Bridal Favorite"
│   ├── data/
│   │   ├── artistProfile.ts          # Name, phone, WhatsApp number, Instagram, location, bio
│   │   ├── galleryData.ts            # Array of gallery images with metadata & categories
│   │   ├── servicesData.ts           # Service packages, descriptions, and inclusions
│   │   └── testimonialsData.ts       # Client reviews, occasion labels, ratings
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces for all data structures
│   └── lib/
│       └── utils.ts                  # Helper functions (WhatsApp link generator, classnames merger)
├── PRD.md
├── Architecture.md
├── Rules.md
├── Phases.md
├── Design.md
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

---

## 7. Folder Explanations
- **`public/images/`**: Stores all static photography. Divided into `gallery/`, `hero/`, and social preview assets (`og-cover.jpg`). No dynamic media server is needed.
- **`src/app/`**: Next.js App Router core files. Contains the global layout, metadata definitions, and root view.
- **`src/components/sections/`**: High-level semantic sections of the home page. Keeping each section isolated makes maintenance simple.
- **`src/components/gallery/`**: Handles all gallery logic (filtering, responsive grid, modal lightbox).
- **`src/components/ui/`**: Atomic design building blocks (buttons, badges, ornamental headers).
- **`src/data/`**: Central single source of truth for all content. Updating text, pricing, or adding photos is done here without touching component markup.
- **`src/types/`**: Strict TypeScript contracts for data safety.
- **`src/lib/utils.ts`**: Pure helper utilities, notably `buildWhatsAppUrl()` to encode message parameters cleanly.

---

## 8. Data Structures & TypeScript Interfaces

```typescript
// src/types/index.ts

export type GalleryCategory = 'all' | 'bridal' | 'arabic' | 'traditional' | 'minimal';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageSrc: string;
  altText: string;
  tags?: string[];
  isFeatured?: boolean;
}

export interface ServicePackage {
  id: string;
  title: string;
  subtitle: string;
  startingPrice?: string;
  duration?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  category: 'bridal' | 'family' | 'festive' | 'hourly';
  whatsAppInquiryTemplate: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  occasion: string; // e.g., "Bridal Mehendi - Sangeet Night"
  location?: string;
  quote: string;
  rating: number; // 1 to 5
  avatarImage?: string;
  date?: string;
}

export interface ArtistProfile {
  name: string;
  brandName: string;
  tagline: string;
  bio: string;
  yearsOfExperience: number;
  bridesAdorned: number;
  location: {
    city: string;
    state: string;
    travelRadiusNote: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsAppNumber: string; // international format without symbols, e.g. "919876543210"
    instagramHandle: string;
    instagramUrl: string;
    email?: string;
  };
  hennaPromise: {
    title: string;
    description: string;
    ingredients: string[];
  };
}
```

---

## 9. State Management Approach
For Version 1, no external state management libraries (Redux, Zustand, MobX) are used. The application relies strictly on standard React local state hooks:
- `selectedCategory`: Managed via `useState<GalleryCategory>('all')` inside `GallerySection`.
- `activeLightboxIndex`: Managed via `useState<number | null>(null)` to control the fullscreen image viewer.
- `isMobileNavOpen`: Managed via `useState<boolean>(false)` in `Header`.

This zero-dependency approach ensures zero bundle bloat, maximum performance, and easy maintainability.

---

## 10. SEO & Social Sharing Requirements
- **Title Tags**: Descriptive, localized page title (e.g., `[Artist Name] | Luxury Bridal & Occasion Mehendi Artist in [City]`).
- **Meta Description**: Compelling, keyword-rich summary emphasizing natural henna, bridal craftsmanship, and direct WhatsApp booking.
- **OpenGraph & Twitter Card Metadata**:
  - `og:title`: "[Artist Name] - Bridal Mehendi Artist"
  - `og:description`: "Explore exquisite handcrafted mehendi designs. Inquire directly on WhatsApp."
  - `og:image`: High-contrast preview card (`/images/og-cover.jpg`) configured at standard `1200 x 630` pixels to ensure stunning visual previews when links are shared in WhatsApp chats or Instagram messages.
- **Structured Data (JSON-LD)**: Schema markup using `LocalBusiness` / `BeautySalon` embedded in `layout.tsx` for enhanced Google search ranking and local map discovery.

---

## 11. Performance Requirements
- **Asset Optimization**:
  - All mehendi photography served via `next/image` with WebP and AVIF modern format support.
  - Priority flag (`priority={true}`) set on the hero mehendi image to eliminate Largest Contentful Paint (LCP) delays.
- **Font Optimization**: Google Fonts `Cormorant Garamond` and `Manrope` imported through `next/font/google` with `display: 'swap'`, resulting in zero external DNS lookup lag and zero render-blocking requests.
- **Target Metrics**:
  - Lighthouse Mobile Performance: **≥ 90**
  - First Contentful Paint (FCP): **< 1.2s**
  - Cumulative Layout Shift (CLS): **< 0.05**
  - Total JavaScript Bundle Size: **< 90 KB gzipped**

---

## 12. Accessibility (a11y) Requirements
- **Semantic HTML5**: Native elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`, `<button>`) utilized throughout.
- **Color Contrast**: All text elements adhere strictly to WCAG 2.1 AA contrast standards (minimum 4.5:1 ratio between text and background).
- **Interactive Targets**: All buttons, links, and filter pills provide a minimum tap target of `44px × 44px` for comfortable finger tapping on smartphones.
- **Screen Reader Readiness**: Meaningful descriptive `alt` text for all mehendi photos (e.g., "Full hand intricate bridal mehendi with lotus and peacock motifs") and explicit `aria-label` attributes on icon-only buttons.
- **Keyboard Navigation**: Full focus visibility and keyboard controls (Escape key to dismiss lightbox, Left/Right arrow keys to navigate images).
