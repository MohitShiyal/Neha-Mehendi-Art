import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { artistProfile } from "@/data/artistProfile";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFF8EF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://neha-mehendi.vercel.app"),
  title: `${artistProfile.brandName} | Luxury Bridal & Occasion Mehendi Artist in Mumbai`,
  description: `${artistProfile.tagline}. Specializing in royal Rajasthani bridal mehendi, sacred traditional motifs, and contemporary Arabic trails with 100% natural organic henna. Inquire directly on WhatsApp.`,
  keywords: [
    "Mehendi Artist Mumbai",
    "Bridal Mehendi Mumbai",
    "Wedding Henna Artist",
    "Organic Henna Cones",
    "Rajasthani Bridal Mehendi",
    "Neha Mehendi Artist",
    "Baby Shower Mehendi",
    "Sangeet Mehendi Packages",
  ],
  authors: [{ name: artistProfile.name }],
  openGraph: {
    title: `${artistProfile.brandName} | Bridal & Occasion Mehendi Artist`,
    description: `Handcrafted bridal mehendi designs made with 100% pure organic henna. Based in Mumbai, available for destination weddings.`,
    url: "https://neha-mehendi.vercel.app",
    siteName: artistProfile.brandName,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: `${artistProfile.brandName} - Royal Bridal Mehendi Showcase`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: artistProfile.brandName,
  image: "https://neha-mehendi.vercel.app/images/og-cover.jpg",
  description: `${artistProfile.tagline}. With over 20 years of craftsmanship, creating royal Rajasthani bridal, sacred traditional motifs, and 100% natural organic henna mehendi.`,
  telephone: artistProfile.contact.phone,
  url: "https://neha-mehendi.vercel.app",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: artistProfile.location.city,
    addressRegion: artistProfile.location.state,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.076,
    longitude: 72.8777,
  },
  areaServed: [
    { "@type": "City", name: "Mumbai" },
    { "@type": "City", name: "Thane" },
    { "@type": "City", name: "Navi Mumbai" },
    { "@type": "State", name: "Maharashtra" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "120",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  sameAs: [artistProfile.contact.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-henna-bg text-henna-text selection:bg-henna-surface selection:text-henna-maroon">
        {children}
      </body>
    </html>
  );
}
