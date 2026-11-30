import React from 'react';
import Image from 'next/image';
import { Maximize2, Sparkles } from 'lucide-react';
import { GalleryItem } from '@/types';
import { Badge } from '@/components/ui/Badge';

export interface GalleryCardProps {
  item: GalleryItem;
  onOpenLightbox: () => void;
  priority?: boolean;
  index?: number;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
  item,
  onOpenLightbox,
  priority = false,
  index,
}) => {
  return (
    <div
      onClick={onOpenLightbox}
      className="group relative rounded-2xl overflow-hidden bg-henna-surface/40 border border-[#E2CEB7] hover:border-henna-gold transition-all duration-300 hover:shadow-2xl hover:shadow-henna-primary/15 hover:-translate-y-1 cursor-pointer flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-henna-cream">
        <Image
          src={item.imageSrc}
          alt={item.altText}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Filmstrip Index Badge */}
        {typeof index === 'number' && (
          <div className="absolute top-3 left-3 z-10 w-7 h-7 rounded-full bg-[#120e0a]/80 backdrop-blur-md border border-henna-gold/60 flex items-center justify-center text-[11px] font-mono font-bold text-henna-gold shadow-md">
            {String(index + 1).padStart(2, '0')}
          </div>
        )}

        {/* Hover / Tap Overlay with Zoom Icon */}
        <div className="absolute inset-0 bg-gradient-to-t from-henna-text/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <span className="text-xs text-white/95 font-medium tracking-wide">
            Tap to view in ultra HD
          </span>
          <div className="w-8 h-8 rounded-full bg-henna-gold/30 backdrop-blur-md text-white border border-henna-gold/50 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Maximize2 className="w-4 h-4 text-henna-gold" />
          </div>
        </div>
      </div>

      {/* Card Details Footer */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-[#FFF8EF]">
        <div>
          <h3 className="font-serif text-lg sm:text-xl font-medium text-henna-text group-hover:text-henna-primary transition-colors leading-snug">
            {item.title}
          </h3>
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {item.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-henna-cream text-henna-muted border border-henna-surface/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
