'use client';

import React, { useEffect, useCallback, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '@/types';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}) => {
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const currentItem = isOpen ? items[currentIndex] : null;

  // Handle touch swipe on smartphones
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchStartX - touchEndX;

    if (deltaX > 45) {
      // Swiped left -> next photo
      onNext();
    } else if (deltaX < -45) {
      // Swiped right -> prev photo
      onPrev();
    }
    setTouchStartX(null);
  };

  // Handle keyboard events
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !currentItem) return null;

  const inquiryUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    `Hi Neha, I am inquiring about this design from your website gallery: "${currentItem.title}". Could you please share booking availability and quote for [Occasion] on [Date]?`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/92 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200"
    >
      {/* Top Bar: Counter & Close */}
      <div className="w-full max-w-5xl flex items-center justify-between text-white/80 z-10 pt-2">
        <span className="text-xs sm:text-sm font-medium tracking-wider">
          {currentIndex + 1} of {items.length}
        </span>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          aria-label="Close fullscreen preview"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Stage with Touch Swipe */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full max-w-4xl flex-1 flex items-center justify-center my-2 sm:my-4 select-none touch-pan-y"
      >
        {/* Previous Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-1 sm:left-4 z-20 p-2 sm:p-3 rounded-full bg-black/50 hover:bg-black/75 text-white/90 transition-all cursor-pointer hover:scale-110 active:scale-95 border border-white/10"
          aria-label="Previous artwork"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* The Image */}
        <div className="relative h-[65vh] sm:h-[72vh] w-full max-w-2xl rounded-2xl overflow-hidden">
          <Image
            src={currentItem.imageSrc}
            alt={currentItem.altText}
            fill
            sizes="(max-width: 768px) 95vw, 700px"
            className="object-contain object-center"
            priority
          />
        </div>

        {/* Next Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-1 sm:right-4 z-20 p-2 sm:p-3 rounded-full bg-black/50 hover:bg-black/75 text-white/90 transition-all cursor-pointer hover:scale-110 active:scale-95 border border-white/10"
          aria-label="Next artwork"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Bar: Title & Inquire CTA */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left z-10">
        <div>
          <h4 className="font-serif text-lg sm:text-xl font-medium text-white">
            {currentItem.title}
          </h4>
          <p className="text-xs text-white/70 line-clamp-1">
            {currentItem.altText}
          </p>
        </div>

        <Button
          href={inquiryUrl}
          variant="whatsapp"
          size="sm"
          className="w-full sm:w-auto shrink-0"
          icon={
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
            </svg>
          }
        >
          Inquire for this Design
        </Button>
      </div>
    </div>
  );
};
