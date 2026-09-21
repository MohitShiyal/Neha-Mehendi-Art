import React from 'react';
import Image from 'next/image';
import { Maximize2, Sparkles } from 'lucide-react';
import { GalleryItem } from '@/types';
import { Badge } from '@/components/ui/Badge';

export interface GalleryCardProps {
  item: GalleryItem;
  onOpenLightbox: () => void;
  priority?: boolean;
}

export const GalleryCard: React.FC<GalleryCardProps> = ({
  item,
  onOpenLightbox,
  priority = false,
}) => {
  return (
    <div
      onClick={onOpenLightbox}
      className="group relative rounded-2xl overflow-hidden bg-henna-surface/40 border border-[#E2CEB7] hover:border-henna-gold transition-all duration-300 hover:shadow-xl hover:shadow-henna-primary/10 cursor-pointer flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-henna-cream">
        <Image
          src={item.imageSrc}
          alt={item.altText}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
        />


        {/* Hover / Tap Overlay with Zoom Icon */}
        <div className="absolute inset-0 bg-gradient-to-t from-henna-text/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
          <span className="text-xs text-white/90 font-medium">
            Tap to view full screen
          </span>
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center">
            <Maximize2 className="w-4 h-4" />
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
