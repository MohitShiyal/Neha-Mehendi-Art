# Product Requirements Document (PRD)

## 1. Product Summary
This project is an elegant, mobile-first portfolio and inquiry/booking website for an independent Mehendi (Henna) artist. Designed specifically to be shared as a direct link across WhatsApp, Instagram bio/DMs, and client referrals, the website serves as a warm, trustworthy digital storefront. It allows prospective brides, families, and party hosts to effortlessly browse authentic mehendi designs, review service packages, verify client testimonials, and instantly contact or book the artist via a pre-filled WhatsApp message or direct phone call.

---

## 2. Target Users & Audience Personas

### Persona 1: The Bride-to-Be (High Value, High Touch)
- **Profile**: Planning her wedding mehendi ceremony, seeking intricate bridal designs (full hands, forearms, feet).
- **Needs**: Wants proof of craftsmanship, clean line-work, stain depth examples, clarity on organic/chemical-free henna safety, and package details.
- **Behavior**: Browsing on a smartphone during wedding planning breaks or sharing links with mother/sisters on WhatsApp groups.

### Persona 2: The Family / Wedding Coordinator
- **Profile**: Booking for family mehendi (sangeet, relatives, bridesmaids) or guest counters.
- **Needs**: Transparent pricing/hourly or per-hand estimates, speed of execution, artist availability for group bookings, reliability.
- **Behavior**: Wants quick, friction-free contact options and instant answers.

### Persona 3: Festival & Special Occasion Clients
- **Profile**: Seeking mehendi for Karwa Chauth, Eid, Diwali, baby showers, engagements, or house parties.
- **Needs**: Simple/minimal or modern Arabic designs, budget-friendly packages, fast booking confirmation.

### Persona 4: Referral & Social Media Visitors
- **Profile**: Clicks a link sent via WhatsApp chat or Instagram story.
- **Needs**: Immediate visual proof within 3 seconds, zero clutter, easy navigation, and direct route to chat with the artist.

---

## 3. User Problems & Market Frustrations
1. **Unorganized Social Media Feeds**: Instagram profiles mix personal stories, reels, low-res reposts, and client tags, making it hard to evaluate pure bridal work systematically.
2. **Missing Pricing & Package Clarity**: Clients dread sending open-ended DMs only to wait days for a basic rate card or package scope.
3. **Safety & Stain Concerns**: Chemical cone allergies and black henna risks are rampant; clients need clear reassurance that the artist mixes 100% natural, skin-safe organic henna.
4. **Friction-Heavy Booking Systems**: Complex booking calendars, login forms, or app downloads scare off wedding planners and family elders who prefer direct human communication.
5. **Slow, Fragmented Inquiries**: General messages like "rate please?" result in tedious back-and-forth about date, location, occasion, and design preference.

---

## 4. Core Value Proposition
- **Handcrafted & Culturally Authentic**: An aesthetic that reflects the richness and warmth of traditional mehendi art without feeling like an off-the-shelf software portfolio.
- **Zero-Friction Mobile Experience**: Optimized for mobile screens, fast loading over cellular networks, and instant one-tap WhatsApp pre-filled messaging.
- **Trust & Reassurance at a Glance**: Transparent service tiers, natural henna pledge, real client testimonials, and curated high-resolution photography.
- **Effortless Artist Inquiries**: Pre-populates essential booking details (date, occasion, venue) straight into the artist's WhatsApp chat.

---

## 5. Main User Flow
```
[Visitor Opens Link] (via WhatsApp / Instagram Bio / Referral)
        │
        ▼
[Hero Section]
• Artist Name & Title
• City / Service Area
• High-Impact Bridal Mehendi Visual
• Primary CTA ("Book on WhatsApp") & Secondary CTA ("Explore Gallery")
        │
        ▼
[Curated Photo Gallery]
• Filterable tabs: Bridal, Arabic / Modern, Traditional, Minimal / Festive
• Tap to view crisp, full-screen image lightbox
        │
        ▼
[Services & Packages]
• Bridal Signature Packages
• Guest & Family Mehendi
• Occasion & Festival Mehendi
• Clear inclusions (Organic cones, aftercare sealant, application duration)
        │
        ▼
[Trust Signals & About the Artist]
• Artist's story, passion, and years of experience
• 100% Natural, Chemical-Free Henna Guarantee
• Genuine client testimonials & bridal feedback quotes
        │
        ▼
[Contact & Booking CTA]
• Sticky mobile WhatsApp button always accessible
• Direct Phone Call button
• Instagram profile link
• Location & booking travel radius
        │
        ▼
[Direct WhatsApp Chat Initiated]
Pre-filled message template opened in WhatsApp:
"Hi, I saw your mehendi work on your website. I want to ask about booking for [occasion] on [date]."
```

---

## 6. Required Pages & Sections (Version 1)

Version 1 is structured as a streamlined, responsive single-page experience (or seamlessly routed views) to eliminate mobile reload delays while keeping deep-linking capability:

1. **Header & Navigation**:
   - Artist brand name / logo emblem
   - Compact navigation menu (Gallery, Services, About, Reviews, Contact)
   - Header quick-action WhatsApp button

2. **Hero Section**:
   - Warm welcome headline
   - Artist name, specialty, and base location
   - High-impact hero artwork showcase
   - Quick action CTAs ("Book on WhatsApp" / "View Gallery")

3. **Curated Gallery Section**:
   - Category filtering: Bridal, Arabic, Traditional, Minimal / Festive
   - High-quality grid layout with zoom/lightbox modal preview
   - Brief caption indicating design style/occasion

4. **Services & Packages Section**:
   - Structured service cards detailing bridal tiers, family packages, and hourly/per-hand options
   - What's included (organic henna paste, natural essential oils, eucalyptus aftercare tips)
   - Direct "Inquire for this Package" button per card

5. **About the Artist Section**:
   - Warm portrait/photo of the artist at work
   - Handcrafted story: journey, artistry philosophy, dedication to stain quality
   - Organic Henna Promise (chemical-free, safe for sensitive skin and expectant mothers)

6. **Testimonials & Reviews Section**:
   - Authentic reviews from real brides and family clients
   - Occasion tags (e.g., "Pooja's Wedding - Delhi", "Ananya's Sangeet")
   - Highlighting stain color, punctuality, and artistic detail

7. **Contact & Booking Section**:
   - Primary WhatsApp booking button with pre-filled message generator
   - One-tap phone call button (`tel:`)
   - Direct link to Instagram profile
   - Service locations and travel availability

8. **Footer**:
   - Copyright, city/region served, quick links, and gentle warm sign-off

---

## 7. Version 1 Feature List

| Feature Category | Features Included |
| :--- | :--- |
| **User Interface & UX** | • Mobile-first responsive layout<br>• Warm ivory, henna brown, and deep maroon visual theme<br>• Custom serif typography for headings, clean sans-serif for body<br>• Sticky mobile WhatsApp quick-action bar |
| **Gallery & Media** | • Curated local image showcase with category filter pills<br>• Responsive image lightbox with smooth opening and closing<br>• Next.js optimized WebP/AVIF images with blur placeholders |
| **Inquiry & Booking** | • WhatsApp deep-link with dynamic pre-filled text template<br>• One-tap phone dialer link<br>• Direct Instagram profile connection |
| **Trust & Information** | • 100% Organic Henna pledge card<br>• Service inclusions & aftercare advice highlights<br>• Real client quotes with occasion context |
| **SEO & Sharing** | • OpenGraph tags with custom social share card (for WhatsApp/iMessage link previews)<br>• Semantic schema metadata (`LocalBusiness` / `BeautySalon`)<br>• Fast load times under 1.5s on mobile 4G |

---

## 8. Features Explicitly Excluded from Version 1
To ensure zero operational maintenance and rapid launch, the following are strictly **out of scope**:
- ❌ User registration, login, or client accounts
- ❌ Database or backend storage (Supabase, Firebase, MongoDB, PostgreSQL)
- ❌ Admin CMS or web-based content dashboard
- ❌ Automated calendar booking engines (Calendly integrations, slot reservations)
- ❌ Payment gateways, advance deposits, or checkout flows (Stripe, Razorpay)
- ❌ AI chat bots, virtual mehendi try-on filters, or AI generators
- ❌ Blog or dynamic article systems
- ❌ Complex custom server architectures

---

## 9. Success Criteria & KPIs
- **Frictionless Conversion**: Over 80% of engaged visitors reach the WhatsApp or phone contact touchpoint within 60 seconds of browsing.
- **Mobile Performance**: Google PageSpeed / Lighthouse Mobile Score > 90 across Performance, Accessibility, and Best Practices.
- **Fast First Impression**: First Contentful Paint (FCP) < 1.2s; Total Blocking Time (TBT) < 100ms on 4G cellular connections.
- **Rich Link Previews**: Every link shared on WhatsApp or Instagram renders an enticing thumbnail image, title, and descriptive tagline.
- **Zero Ongoing Maintenance**: Completely static architecture with zero database downtime, zero server costs, and instant free hosting on Vercel.
