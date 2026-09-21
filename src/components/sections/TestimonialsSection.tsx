import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonialsData';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-henna-cream/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Words of Love"
          title="What Our Brides & Families Say"
          description="Read genuine experiences from brides and families across Mumbai who trusted Neha for their special milestones."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl p-6 sm:p-7 bg-[#FFF8EF] border border-[#E2CEB7] shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-henna-gold mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Quote */}
                <p className="text-henna-text/90 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Client Info */}
              <div className="pt-4 border-t border-henna-surface flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-semibold text-henna-text">
                    {review.clientName}
                  </h4>
                  <p className="text-xs text-henna-primary font-medium">
                    {review.occasion}
                  </p>
                </div>
                {review.location && (
                  <span className="text-[11px] text-henna-muted">
                    {review.location}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
