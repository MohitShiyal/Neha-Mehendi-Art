import React from 'react';
import { Header } from '@/components/layout/Header';
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeRibbon } from '@/components/ui/MarqueeRibbon';
import { GallerySection } from '@/components/sections/GallerySection';
import { HennaCustomizer } from '@/components/ui/HennaCustomizer';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { CareGuideSection } from '@/components/sections/CareGuideSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-henna-bg selection:bg-henna-surface selection:text-henna-maroon">
      {/* Persistent Navigation Header */}
      <Header />

      {/* Main Page Flow */}
      <main className="flex-1">
        <HeroSection />
        <MarqueeRibbon />
        <GallerySection />
        <HennaCustomizer />
        <ServicesSection />
        <AboutSection />
        <CareGuideSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile & Desktop WhatsApp Booking Actions */}
      <FloatingWhatsApp />
    </div>
  );
}

