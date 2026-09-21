'use client';

import React, { useState } from 'react';
import { galleryItems } from '@/data/galleryData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GalleryCard } from '@/components/gallery/GalleryCard';
import { LightboxModal } from '@/components/gallery/LightboxModal';
import { ShieldCheck } from 'lucide-react';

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

        {/* Unified Editorial Photo Grid giving each artwork equal prominence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryItems.map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              onOpenLightbox={() => setLightboxIndex(index)}
              priority={index < 3}
            />
          ))}
        </div>

        {/* Authenticity Guarantee Banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-henna-cream border border-henna-surface text-henna-text text-xs sm:text-sm font-medium">
            <ShieldCheck className="w-4 h-4 text-henna-olive" />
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
