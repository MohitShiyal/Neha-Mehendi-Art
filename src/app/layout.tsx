import type { Metadata, Viewport } from "next";
import "./globals.css";
import { artistProfile } from "@/data/artistProfile";

export const viewport: Viewport = {
  themeColor: "#FFF8EF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://neha-mehendi.vercel.app"),
  title: `${artistProfile.brandName} | 25+ Years of Royal Bridal Artistry in Mumbai`,
  description: `${artistProfile.tagline}. 25+ Years of Royal Bridal Artistry in Mumbai. Specializing in royal Rajasthani bridal mehendi, sacred traditional motifs, and contemporary Arabic trails with 100% natural organic henna. Inquire directly on WhatsApp.`,
  keywords: [
    "25+ Years Experience Mehendi Artist",
    "Royal Bridal Artistry Mumbai",
    "Mehendi Artist Mumbai",
    "Bridal Mehendi Mumbai",
    "Wedding Henna Artist Mumbai",
    "Organic Henna Cones",
    "Rajasthani Bridal Mehendi",
    "Neha Mehendi Artist",
    "Baby Shower Mehendi",
    "Sangeet Mehendi Packages",
  ],
  authors: [{ name: artistProfile.name }],
  openGraph: {
    title: `${artistProfile.brandName} | 25+ Years of Royal Bridal Artistry in Mumbai`,
    description: `25+ Years of Royal Bridal Artistry in Mumbai by Neha Shiyal. Handcrafted bridal mehendi designs made with 100% pure organic henna. Available across Mumbai and destination weddings.`,
    url: "https://neha-mehendi.vercel.app",
    siteName: artistProfile.brandName,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: `${artistProfile.brandName} - 25+ Years of Royal Bridal Artistry in Mumbai`,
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
  description: `${artistProfile.tagline}. 25+ Years of Royal Bridal Artistry in Mumbai, creating royal Rajasthani bridal, sacred traditional motifs, and 100% natural organic henna mehendi.`,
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
      className="h-full antialiased scroll-smooth"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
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
