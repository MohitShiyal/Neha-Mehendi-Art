import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { StainTimeline } from '@/components/ui/StainTimeline';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-henna-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Craftsmanship & Safety"
          title="Meet Neha Shiyal & The Organic Promise"
          description="Every bride deserves not only breathtaking mehendi designs, but also the safety and peace of mind that comes with 100% natural henna."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Artwork Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="relative rounded-3xl overflow-hidden bg-henna-cream border-2 border-henna-surface shadow-xl">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/gallery/bridal-swans-jharokha-palms.jpg"
                    alt="Traditional Bridal Palms with Sacred Swans hand-drawn by Neha Shiyal"
                    fill
                    sizes="(max-width: 768px) 100vw, 450px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="p-4 bg-henna-cream/90 backdrop-blur-sm border-t border-henna-surface text-center">
                  <p className="font-serif text-base font-semibold text-henna-text">
                    Sacred Swans & Lotus Jharokha Palms
                  </p>
                  <p className="text-xs text-henna-muted">
                    Original bridal artwork hand-drawn by Neha
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story & 100% Organic Henna Pledge */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2">
                <Badge variant="bridal" size="md" icon={<Heart className="w-3.5 h-3.5" />}>
                  {artistProfile.yearsOfExperience}+ Years Experience
                </Badge>
                <Badge variant="gold" size="md">
                  Mumbai & Travel
                </Badge>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-henna-text">
                Passion for Tradition, Care for Your Skin
              </h3>

              <p className="text-henna-muted text-base leading-relaxed">
                {artistProfile.bio}
              </p>
            </div>

            {/* The 100% Organic Henna Guarantee Box */}
            <div className="rounded-3xl bg-[#F7EBDD] p-6 sm:p-8 border border-[#E2CEB7] relative overflow-hidden shadow-sm">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#6F7A3A]/15 text-[#525B28] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-serif text-xl sm:text-2xl font-semibold text-henna-text">
                    {artistProfile.hennaPromise.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-henna-muted mt-1 leading-relaxed">
                    {artistProfile.hennaPromise.description}
                  </p>
                </div>
              </div>

              {/* Ingredients Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-[#E2CEB7]/70">
                {artistProfile.hennaPromise.ingredients.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-henna-text">
                    <CheckCircle2 className="w-4 h-4 text-[#6F7A3A] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stain Tip */}
            <p className="text-xs text-henna-muted italic bg-henna-surface/40 px-4 py-2.5 rounded-xl border border-henna-surface">
              💡 <strong>Pro Tip for Brides:</strong> Book your bridal mehendi application 48 hours prior to your wedding day to allow the natural henna stain to peak into its deepest mahogany shade.
            </p>
          </div>
        </div>

        {/* Interactive Stain Timeline Component */}
        <div className="mt-14 sm:mt-18">
          <StainTimeline />
        </div>
      </div>
    </section>
  );
};
