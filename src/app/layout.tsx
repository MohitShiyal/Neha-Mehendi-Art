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
      <body className="min-h-full flex flex-col bg-henna-bg text-henna-text selection:bg-henna-surface selection:text-henna-maroon">
        {children}
      </body>
    </html>
  );
}
