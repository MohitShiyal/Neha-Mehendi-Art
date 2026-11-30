'use client';

import React, { useState } from 'react';
import { galleryItems } from '@/data/galleryData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GalleryCard } from '@/components/gallery/GalleryCard';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { CharacterCarousel } from '@/shaders/character-carousel/CharacterCarousel';
import '@/shaders/threeui.css';
import { ShieldCheck, Compass } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => ((prev! + 1) % galleryItems.length));
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="py-16 md:py-24 bg-henna-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Handcrafted Showcase"
          title="Curated Mehendi Artistry"
          description="Every design in this collection is an authentic, original creation hand-drawn with 100% natural organic henna. Tap any artwork to view in high-resolution detail."
        />

        {/* Interactive 3D Mehendi Filmstrip Carousel Showcase */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-henna-primary flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#800000]" />
                Interactive 3D Stage
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-henna-text mt-0.5">
                3D Mehendi Filmstrip Showcase
              </h3>
            </div>
            <p className="text-xs text-henna-muted font-medium bg-[#FFFDD0] px-4 py-2 rounded-full border border-[#800000]/30 text-center sm:text-left shadow-sm flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#800000] animate-pulse" />
              <span>↔ Drag, swipe, scroll, or use arrows • Tap focused photo for HD zoom</span>
            </p>
          </div>
          <div className="w-full h-[480px] sm:h-[540px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#800000] relative bg-[#FFFDD0] shadow-[#800000]/15">
            <CharacterCarousel
              variant="filmstrip"
              speed={1.00}
              scale={1.00}
              opacity={1.00}
              hue={0}
              saturation={1.00}
              brightness={1.00}
              onSelect={(index) => setLightboxIndex(index)}
            />
          </div>
        </div>

        {/* Authenticity Guarantee Banner */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDD0] border border-[#800000]/30 text-[#800000] text-xs sm:text-sm font-medium shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#800000]" />
            <span>
              100% Authentic Handcrafted Work • Personally drawn by Neha Shiyal
            </span>
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <LightboxModal
        items={galleryItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </section>
  );
};
