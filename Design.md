# Design System & Visual Direction

## 1. Design Personality & Brand Atmosphere
The design personality is **warm, handcrafted, artisanal, and culturally rich**—reminiscent of the joy, celebration, and intimate bridal rituals of Indian weddings. 

It balances timeless tradition with modern editorial refinement. It must never feel like a sterile corporate tech template or a generic developer portfolio. Instead, stepping onto the site should feel like entering a boutique bridal salon: calming, hospitable, elegant, and infused with the rich, earthy aromas and deep mahogany tones of pure henna.

---

## 2. Visual Keywords
- **Handcrafted & Artisanal**: Celebrating organic, hand-drawn linework and authentic craftsmanship.
- **Warm & Welcoming**: Inviting ivory and warm cream tones that embrace the visitor.
- **Deep & Earthy**: Rich henna hues, deep festive maroon, and aged parchment browns.
- **Festive & Celebratory**: Subtle touches of muted celebratory gold without garish gloss or fake glitter.
- **Photo-First & Transparent**: Crystal-clear, uncompressed focus on authentic mehendi stains and real brides.
- **Effortless & Accessible**: Clear touch points, readable typography, and one-tap communication.

---

## 3. Color System

The palette is derived directly from the natural life cycle of natural mehendi—from sun-dried organic leaves and steeped henna paste to rich dark mahogany stains and celebratory wedding attire.

| Role | Color Name | Hex Code | Purpose & Usage |
| :--- | :--- | :--- | :--- |
| **Base Background** | Warm Ivory | `#FFF8EF` | Main page background; soft, warm, gentle on mobile screens, zero glare. |
| **Subtle Surface** | Soft Cream | `#F7EBDD` | Secondary section background; provides gentle visual separation between sections. |
| **Card Surface** | Warm Beige | `#F1DEC8` | Surface for service packages, testimonial cards, and detail containers. |
| **Primary Text** | Deep Brown | `#2F1A12` | Main body copy, headings, and high-contrast labels (WCAG AAA compliant on ivory). |
| **Muted Text** | Muted Brown | `#6E4A3A` | Subheadings, dates, package feature descriptions, secondary metadata. |
| **Primary Brand** | Henna Brown | `#8A3F24` | Primary buttons, active filter tabs, key icons, brand emblem. |
| **Secondary Brand** | Deep Maroon | `#7A1F2B` | Bridal accent badges, hover highlights, special package callouts. |
| **Luxury Accent** | Muted Gold | `#C79A45` | Ornamental divider lines, star ratings, subtle borders, premium accents. |
| **Organic Highlight**| Olive Green | `#6F7A3A` | "100% Organic Henna" badges, nature/leaf accents, trust verification tags. |
| **Direct Action** | WhatsApp Green | `#25D366` | Dedicated WhatsApp icon & floating conversion button. |

### Tailwind CSS Color Tokens Configuration
```typescript
// tailwind.config.ts color extensions
colors: {
  henna: {
    bg: '#FFF8EF',         // Warm Ivory
    cream: '#F7EBDD',      // Soft Cream
    surface: '#F1DEC8',    // Warm Beige Surface
    text: '#2F1A12',       // Deep Brown
    muted: '#6E4A3A',      // Muted Brown
    primary: '#8A3F24',    // Henna Brown
    maroon: '#7A1F2B',     // Deep Maroon
    gold: '#C79A45',       // Muted Gold Accent
    olive: '#6F7A3A',      // Olive Green
    whatsapp: '#25D366',   // WhatsApp Green
  }
}
```

---

## 4. Typography Direction

The typographic hierarchy blends classical high-fashion bridal serif with modern, highly legible sans-serif for mobile comfort.

### Heading Font: Cormorant Garamond (or Playfair Display)
- **Classification**: High-contrast Editorial Serif.
- **Personality**: Romantic, regal, classic, evocative of Indian royal wedding invitations.
- **Application**:
  - Main Page Titles (`h1`): 36px to 48px on mobile, 56px to 64px on desktop.
  - Section Headings (`h2`): 28px to 34px on mobile, 40px on desktop.
  - Package / Card Titles (`h3`): 22px to 26px.
- **Styling**: Medium / Semi-bold (`font-medium` or `font-semibold`), relaxed letter tracking (`tracking-wide`).

### Body Font: Manrope (or Inter)
- **Classification**: Modern Geometric Humanist Sans-Serif.
- **Personality**: Crisp, approachable, clear at small sizes, optimal for reading on handheld smartphones.
- **Application**:
  - Body Text: 15px to 16px, line height 1.6 (`leading-relaxed`).
  - Small Metadata / Badges: 12px to 13px, medium weight (`font-medium`).
  - Buttons / Navigation: 14px to 15px, semi-bold (`font-semibold`), slight uppercase tracking (`tracking-wider`).

---

## 5. Layout Style
- **Mobile-First Orientation**: Every component is conceived for a vertical smartphone viewport (375px to 430px wide).
- **Single-Page Seamless Narrative**: Clean anchor-scrolling flow (Hero → Gallery → Services → About → Testimonials → Contact) eliminating page reload delays.
- **Generous Spacing**: Section padding of `py-16` to `py-24` with breathing space so designs and photography feel prized rather than cramped.
- **Ornamental Dividers**: Subtle handcrafted decorative dividers between sections (delicate lotus or paisley-inspired motif in muted gold `#C79A45`).

---

## 6. Image Style & Media Direction
- **Authenticity Over Stock Photos**: Only real, natural photography. No plastic-looking AI faces or generic stock library vectors.
- **Warm Color Grading**: Natural sunlight or warm bridal halogen tones that accentuate rich dark brown henna stains against glowing skin.
- **Detail Shots & Whole Ensembles**: A balanced mix of close-up fingertip and palm filigree alongside full bridal arms and feet compositions.
- **Stain Demonstration**: Showing genuine mature stain photographs (36–48 hours post-application) to demonstrate richness.
- **Container Styling**: Softly rounded image frames (`rounded-2xl`) with hairline warm borders (`border border-[#F1DEC8]`) and soft ambient shadows.

---

## 7. Background Treatment
- **Ivory Canvas**: Primary background is solid warm ivory `#FFF8EF`.
- **Subtle Texture**: An optional, ultra-faint organic paper/linen grain or delicate watermark paisley vector with `opacity-5` to `opacity-10`.
- **Soft Ambient Vignette**: Warm radial glow behind the hero image to draw the eye naturally to the bridal artwork.
- **Zero Heavy Gradients**: No bright tech meshes or aggressive linear color blends.

---

## 8. Button & Interactive Component Style

### Primary WhatsApp Action Button
- **Appearance**: Pill-shaped (`rounded-full`), deep Henna Brown (`#8A3F24`) or signature WhatsApp Green (`#25D366`), white bold text, accompanied by the official WhatsApp SVG icon.
- **Tactile Sensation**: Subtle scale on tap (`active:scale-95`), soft warm shadow (`shadow-md hover:shadow-lg`).
- **Minimum Tap Size**: At least `48px` height with generous horizontal padding (`px-6`).

### Secondary / Outline Button
- **Appearance**: Rounded pill (`rounded-full`) with a fine border (`border-2 border-[#8A3F24]`), Henna Brown text, transparent background.
- **Hover/Tap**: Fills with soft cream `#F7EBDD` or henna brown on hover.

### Floating Mobile Contact Bar
- **Position**: Fixed bottom edge on mobile screens (`bottom-4 right-4` or a pinned bottom action strip).
- **Function**: Guarantees the visitor is never more than 1 tap away from chatting with the artist.

---

## 9. Card Style (Services & Testimonials)
- **Background**: Warm Beige Surface (`#F1DEC8`) or Soft Cream (`#F7EBDD`).
- **Borders**: Thin, delicate border in `#E2CEB7` or muted gold `#C79A45`.
- **Corners**: Gentle organic curvature (`rounded-2xl` / 16px radius).
- **Padding**: Generous interior breathing room (`p-6` on mobile, `p-8` on desktop).
- **Shadow**: Gentle warm shadow (`shadow-[0_8px_30px_rgb(47,26,18,0.06)]`), avoiding harsh cold black shadows.

---

## 10. Navigation Style
- **Sticky Header**: Translucent warm ivory with soft backdrop blur (`bg-[#FFF8EF]/90 backdrop-blur-md`).
- **Brand Emblem**: Artist monogram or elegant cursive signature brand mark in Henna Brown.
- **Mobile Menu**: Fullscreen or slide-over drawer in warm ivory with clear, large tap targets and a direct WhatsApp button.
- **Desktop Nav**: Minimal inline links in Deep Brown `#2F1A12` with subtle gold underline hover effect.

---

## 11. Animation Direction
- **Philosophy**: Gentle, fluid, and unobtrusive. Animations should feel like a silk sari unfolding—smooth, graceful, never startling.
- **Micro-interactions**:
  - Image hover: Smooth subtle zoom (`scale-105 transition-transform duration-500 ease-out`).
  - Filter pills: Smooth background color transition (`transition-colors duration-200`).
  - Lightbox modal: Soft fade and gentle scale-up (`transition-opacity duration-300`).
- **Strictly Avoid**: Jittery carousels, bouncing floating heads, autoplaying sound, spinning 3D cubes, or parallax that causes scroll sickness on phones.

---

## 12. Responsive Behavior Matrix
- **Mobile (320px – 480px)**:
  - Single column layouts throughout.
  - Sticky bottom WhatsApp bar or floating pill.
  - Gallery displays as a clean single-column or 2-column compact grid.
  - Horizontal swipeable or stacked service cards.
- **Tablet (481px – 768px)**:
  - 2-column gallery grid.
  - 2-column service card layout.
  - Expanded hero section with side-by-side text and photo composition.
- **Desktop (769px – 1280px+)**:
  - Max container width clamped at `max-w-6xl` or `max-w-7xl` with centered alignment.
  - 3-column photo gallery.
  - 3-column service tier comparison.

---

## 13. Anti-Patterns (Things to Avoid at All Costs)
- ❌ **No Generic Tech/Developer Portfolio Elements**: No "Skills", "GitHub", "Projects", or code-like badges.
- ❌ **No Cold Grays or Pure Blacks**: Never use `#000000` or `#F3F4F6`. Always use warm-tinted tones.
- ❌ **No Artificial Stock Photos**: No European bridal stock or generic clip-art hands.
- ❌ **No Complex Booking Calenders or Logins**: No "Create an Account" or "Select Time Slot" calendars in V1.
- ❌ **No Garish Animations**: No flying particles, neon glows, or flashing sales countdowns.
- ❌ **No Missing WhatsApp Context**: Never send a blank WhatsApp link; always provide pre-filled inquiry text.
