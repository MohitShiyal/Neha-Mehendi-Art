import React from 'react';
import Image from 'next/image';
import { MapPin, Sparkles, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { Badge } from '@/components/ui/Badge';

export const HeroSection: React.FC = () => {

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24 lg:pt-20 lg:pb-32">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-henna-surface/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Location & Status Badge */}
            <div className="inline-flex items-center gap-2">
              <Badge variant="gold" size="md" icon={<MapPin className="w-3.5 h-3.5 text-henna-gold" />}>
                Mumbai & Destination Weddings
              </Badge>
              <Badge variant="organic" size="md" icon={<ShieldCheck className="w-3.5 h-3.5 text-henna-olive" />}>
                100% Organic Henna
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-henna-text tracking-tight leading-[1.15]">
              Handcrafted Bridal & Occasion Mehendi Artistry
            </h1>

            {/* Sub-headline */}
            <p className="text-henna-muted text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Welcome to the personal portfolio of <strong className="text-henna-text font-semibold">{artistProfile.name}</strong> ({artistProfile.brandName}). With over 20 years of dedicated craftsmanship, bringing timeless royal Rajasthani detailing, sacred motifs, and deep mahogany stains to your wedding day and celebrations.
            </p>


            {/* Trust Counters */}
            <div className="pt-6 border-t border-henna-surface/70 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-primary">
                  {artistProfile.yearsOfExperience}+
                </span>
                <span className="text-xs sm:text-sm text-henna-muted">
                  Years Artistry
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-maroon">
                  1,500+
                </span>
                <span className="text-xs sm:text-sm text-henna-muted">
                  Brides Adorned
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-gold">
                  100%
                </span>
                <span className="text-xs sm:text-sm text-henna-muted">
                  Pure Organic Henna
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-henna-gold/30 to-henna-maroon/20 rounded-[2.5rem] blur-xl -z-10" />

              <div className="relative rounded-3xl overflow-hidden bg-henna-cream border-2 border-henna-gold/40 shadow-2xl shadow-henna-text/10">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/hero/hero-bridal.jpg"
                    alt="Royal Bridal Mehendi Full Arm artwork by Neha Mehendi Artist"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                    className="object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Artwork Caption */}
                <div className="absolute bottom-4 inset-x-4 bg-henna-bg/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-henna-surface shadow-lg text-center">
                  <p className="font-serif text-base font-medium text-henna-text">
                    Royal Full-Arm Bridal Artistry
                  </p>
                  <p className="text-[11px] text-henna-muted tracking-wide">
                    Hand-drawn with 100% pure organic henna
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
