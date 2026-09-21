import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}) => {
  const isCenter = align === 'center';

  return (
    <div className={cn('mb-12 md:mb-16', isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl', className)}>
      {eyebrow && (
        <span className="inline-block text-xs md:text-sm font-semibold tracking-widest text-henna-primary uppercase mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-henna-text tracking-tight leading-tight">
        {title}
      </h2>

      {/* Handcrafted ornamental henna motif divider */}
      <div className={cn('flex items-center gap-3 my-4', isCenter ? 'justify-center' : 'justify-start')}>
        <span className="h-[1px] w-12 bg-henna-gold/50" />
        <svg
          className="w-5 h-5 text-henna-gold fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Subtle 8-petal lotus/mandala mehendi motif */}
          <path d="M12 2C11.5 5 9.5 8 7 9C9.5 10 11.5 13 12 16C12.5 13 14.5 10 17 9C14.5 8 12.5 5 12 2Z" />
          <circle cx="12" cy="18" r="1.5" />
          <circle cx="5" cy="9" r="1.2" />
          <circle cx="19" cy="9" r="1.2" />
        </svg>
        <span className="h-[1px] w-12 bg-henna-gold/50" />
      </div>

      {description && (
        <p className="text-henna-muted text-base md:text-lg leading-relaxed mt-2 font-normal">
          {description}
        </p>
      )}
    </div>
  );
};
