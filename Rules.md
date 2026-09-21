# Project Rules & Constraints

## 1. Project Boundaries
- **Target Deliverable**: A high-touch, mobile-first portfolio and booking inquiry website specifically tailored for a real mehendi artist.
- **Version 1 Scope**: Strictly limited to a static showcase, photo-first gallery, service descriptions, trust badges, testimonials, and one-tap contact/booking via WhatsApp and phone.
- **Strictly Prohibited in Version 1**:
  - No database configurations (No Supabase, Firebase, MongoDB, Prisma, or SQLite).
  - No user authentication, client portals, or admin dashboards.
  - No automated booking calendars (Calendly, Cal.com, custom schedulers).
  - No payment gateways (Stripe, Razorpay, PayPal).
  - No AI chatbot widgets or virtual try-on gimmicks.
  - No blog or CMS engines.
- **Guiding Philosophy**: Every line of code and design element must serve one primary purpose: *converting visitors into WhatsApp inquiries*.

---

## 2. Technology Rules
1. **Framework**: Standard Next.js with App Router and TypeScript.
2. **Styling**: Tailwind CSS for atomic utilities and design tokens. Avoid adding heavy third-party UI component libraries (do NOT install Material UI, Chakra UI, Ant Design, or Bootstrap).
3. **Icons**: Lucide React for lightweight, clean SVG icons.
4. **Data Persistence**: All content must reside in static TypeScript files inside `src/data/`.
5. **State**: Standard React hooks (`useState`, `useCallback`) only. Do NOT install Redux, Zustand, Recoil, or MobX.
6. **Images**: All images must be served via `next/image` with explicit width/height or `fill` with `sizes` specified.
7. **Deployment Target**: Zero-config static output deployed on Vercel.

---

## 3. Design Rules
1. **Palette Adherence**: Strictly adhere to the bespoke warm earthy palette:
   - Background Ivory: `#FFF8EF`
   - Soft Cream: `#F7EBDD`
   - Warm Beige Surface: `#F1DEC8`
   - Deep Brown Text: `#2F1A12`
   - Muted Brown: `#6E4A3A`
   - Henna Brown Primary: `#8A3F24`
   - Deep Maroon Secondary: `#7A1F2B`
   - Muted Gold Accent: `#C79A45`
   - Olive Highlight: `#6F7A3A`
2. **No Generic Tech Aesthetic**: Avoid dark modern neon modes, harsh pure blacks (`#000000`), cold grays (`#E5E7EB`), corporate blues, and tech gradients.
3. **No Over-Animation**: Avoid distracting 3D tilts, auto-sliding carousels with harsh motion, or floating particle systems. Use subtle, elegant fade-ins and micro-interactions.
4. **Handcrafted & Organic Details**: Soft rounded corners, delicate floral/paisley ornamental dividers, and warm tactile cards reflecting traditional Indian celebration culture.

---

## 4. UI Rules
1. **Mobile-First Tap Optimization**: Design for 375px width first. Every clickable element (buttons, cards, filter pills) must have a tap area of at least `44px × 44px`.
2. **Sticky Contact Accessibility**: The WhatsApp contact trigger must remain easily reachable on mobile devices at all times (via a persistent floating pill button or quick bottom bar).
3. **Card Contrast & Spacing**: Content cards must use the warm beige surface (`#F1DEC8`) with subtle borders, generous inner padding (`p-5` to `p-8`), and ample whitespace.
4. **Photo First**: Images are the strongest sales tool. High-resolution, uncropped detail shots with instant fullscreen lightbox capability.
5. **No Stock Photo Feel**: Photos must depict authentic mehendi application, real bridal hands/feet, natural brown stain development, and real ceremony warmth.

---

## 5. Content Rules
1. **Language & Tone**: Warm, gracious, respectful, and celebratory. Use phrases that resonate with brides and families (e.g., *"Adorning brides with love & organic henna"*, *"Cherished memories for your special day"*).
2. **Never Look Like a Developer Portfolio**:
   - ❌ BANNED SECTIONS: "Skills", "Tech Stack", "Projects", "Resume", "GitHub link", "Experience Timeline (corporate style)", "Hire Me for Dev Work".
   - ✔️ REQUIRED SECTIONS: "Bridal Collections", "Our Services & Packages", "The Organic Henna Promise", "What Brides Say", "Book Your Date".
3. **Clear Pre-filled WhatsApp Inquiry**: Always format WhatsApp links with a pre-filled, polite message template:
   `"Hi, I saw your mehendi work on your website. I want to ask about booking for [occasion] on [date]."`
4. **Safety Highlight**: Prominently state that henna cones are 100% organic, handmade, and free of harmful chemicals/PPD.

---

## 6. Code Rules
1. **Simplicity Over Cleverness**: Code must be clear, well-commented, and easily understandable for a beginner or non-senior developer.
2. **Component Modularity**: Keep components single-purpose and under 200 lines where practical.
3. **Strict TypeScript Types**: No `any` types. Define all data models in `src/types/index.ts`.
4. **Semantic HTML**: Use proper tags (`<section>`, `<article>`, `<header>`, `<footer>`, `<figure>`, `<figcaption>`).
5. **Clean Imports**: Use `@/` path aliases for internal modules (e.g., `@/components/ui/Button`).
6. **No Unused Code**: Delete unused components, variables, and CSS declarations.

---

## 7. Error Handling Rules
1. **Image Fallbacks**: If an image fails to load or has an invalid path, provide an elegant placeholder with a henna motif rather than a broken image icon.
2. **Contact Link Resiliency**: Ensure WhatsApp links gracefully fallback to web WhatsApp (`https://wa.me/...`) if the native app is not installed.
3. **Custom 404 Page**: Provide a warm, styled `not-found.tsx` with the brand colors and an immediate "Back to Home" button.
4. **Input Boundary Validation**: Clean and sanitize any contact query parameters or phone number strings.

---

## 8. Accessibility Rules
1. **WCAG 2.1 AA Compliance**: Deep brown text (`#2F1A12`) on ivory (`#FFF8EF`) guarantees an exceptional contrast ratio (> 10:1), far exceeding the 4.5:1 requirement.
2. **Descriptive Alt Attributes**: Every image must describe the mehendi design type, placement, and motifs.
3. **Keyboard Navigable**: Lightbox must support `Escape` to close, and arrow keys to cycle images.
4. **Focus Rings**: Ensure clear, visible focus outlines on all interactive elements.

---

## 9. Performance Rules
1. **Static Pre-rendering**: The entire site must be pre-rendered to static HTML/CSS at build time.
2. **Optimized Hero Loading**: The hero image must use `priority={true}` to prevent layout shift and maximize LCP.
3. **Responsive Image Sizes**: Utilize Next.js `sizes` attribute on all gallery images to avoid downloading desktop-sized images on 390px mobile screens.
4. **Zero Layout Shifts (CLS = 0)**: Explicit aspect ratios on all image containers.

---

## 10. AI Assistant Mandatory Rules
- **Rule 1**: Read all planning documents (`PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`, `Design.md`) before writing any code.
- **Rule 2**: Strictly follow the sequence outlined in `Phases.md`. Do not jump ahead to later phases prematurely.
- **Rule 3**: Do NOT create `Memory.md` yet. `Memory.md` must only be created once coding implementation starts.
- **Rule 4**: Keep code and explanation accessible and readable for a beginner.
- **Rule 5**: Ask for user confirmation before introducing any major architectural change or external dependency.
- **Rule 6**: Do NOT install or configure Supabase or any database.
- **Rule 7**: Do NOT build authentication, login, or admin features.
- **Rule 8**: Do NOT over-engineer the application. Maintain minimal dependencies.
- **Rule 9**: Do NOT use generic software portfolio templates, developer jargon, or sterile corporate aesthetics.
