'use client';

import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Clock,
  ShieldCheck,
  Heart,
  MessageCircle,
  Users,
  Check,
  HelpCircle,
} from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl, cn } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface Option {
  id: string;
  label: string;
  description: string;
  badge?: string;
}

const occasions: Option[] = [
  {
    id: 'bridal',
    label: 'Royal Bridal',
    description: 'Full bespoke wedding mehendi with personalized motifs & storytelling',
    badge: 'Most Popular',
  },
  {
    id: 'sangeet',
    label: 'Sangeet & Bridesmaids',
    description: 'Festive, fast & photogenic patterns for bridesmaids and close family',
  },
  {
    id: 'baby-shower',
    label: 'Baby Shower (Godh Bharai)',
    description: 'Auspicious Kamdhenu cow & sacred cradle motifs with 100% gentle organic cones',
    badge: '100% Safe',
  },
  {
    id: 'festive',
    label: 'Festive / Intimate Function',
    description: 'Karwa Chauth, Teej, Eid or intimate festive family gatherings',
  },
];

const coverages: Option[] = [
  {
    id: 'full-elbow',
    label: 'Full Arms (to Elbows) + Feet',
    description: 'Intricate front & back full arms up to elbows plus ornate payal bridal feet',
  },
  {
    id: 'forearm',
    label: 'Mid-Forearm + Payal Feet',
    description: 'Classic coverage extending to mid-forearm with graceful foot payal bands',
  },
  {
    id: 'palms-wrists',
    label: 'Palms & Wrists Only',
    description: 'Elegant mandalas, floral vines, or contemporary Arabic trails',
  },
  {
    id: 'custom',
    label: 'Custom / Specific Placement',
    description: 'Special requests, backhand emphasis, or bespoke silhouette elements',
  },
];

const guestOptions: Option[] = [
  {
    id: 'solo',
    label: 'Just Me (Bride / Host)',
    description: 'Dedicated one-on-one focused artistic session',
  },
  {
    id: 'small-group',
    label: 'Bride + 4 to 8 Guests',
    description: 'Bride plus immediate family and bridesmaids',
  },
  {
    id: 'grand-sangeet',
    label: 'Grand Party (10 to 25+ Guests)',
    description: 'Full celebration with assistant artist support available',
    badge: 'Team Available',
  },
];

export const HennaCustomizer: React.FC = () => {
  const [selectedOccasion, setSelectedOccasion] = useState<string>('bridal');
  const [selectedCoverage, setSelectedCoverage] = useState<string>('full-elbow');
  const [selectedGuests, setSelectedGuests] = useState<string>('solo');
  const [addStoryMotifs, setAddStoryMotifs] = useState<boolean>(false);

  // Calculate dynamic estimates
  const estimates = useMemo(() => {
    let durationText = '4 – 6 Hours';
    let conesText = '4 – 6 Fresh Organic Cones';
    let advice = 'Apply 48 hours before wedding day for maximum deep mahogany oxidation.';

    if (selectedOccasion === 'bridal') {
      if (selectedCoverage === 'full-elbow') {
        durationText = selectedGuests === 'solo' ? '4.5 – 6.5 Hours' : '6 – 8+ Hours';
        conesText = selectedGuests === 'solo' ? '5 – 7 Organic Cones' : '10 – 16 Organic Cones';
      } else if (selectedCoverage === 'forearm') {
        durationText = selectedGuests === 'solo' ? '3 – 4.5 Hours' : '5 – 7 Hours';
        conesText = selectedGuests === 'solo' ? '4 – 5 Organic Cones' : '8 – 12 Organic Cones';
      } else {
        durationText = selectedGuests === 'solo' ? '2 – 3 Hours' : '4 – 6 Hours';
        conesText = '4 – 8 Organic Cones';
      }
    } else if (selectedOccasion === 'sangeet') {
      if (selectedGuests === 'grand-sangeet') {
        durationText = '4 – 6 Hours (Group setup / Assistants available)';
        conesText = '15 – 25+ Fresh Organic Cones';
        advice = 'Speedy, stylish 5-10 minute applications per hand to keep all guests delighted.';
      } else {
        durationText = '2.5 – 4 Hours';
        conesText = '8 – 12 Fresh Organic Cones';
        advice = 'Perfect for an intimate pre-wedding celebration with close friends.';
      }
    } else if (selectedOccasion === 'baby-shower') {
      durationText = '2 – 3 Hours';
      conesText = '3 – 5 Ultra-Mild Organic Cones';
      advice = '100% triple-sifted natural Sojat henna safe for expectant mothers and sensitive skin.';
    } else {
      durationText = '1.5 – 3 Hours';
      conesText = '2 – 4 Organic Cones';
      advice = 'Ideal for festivals and special family milestones.';
    }

    if (addStoryMotifs) {
      durationText += ' (+1 Hr Custom Art)';
    }

    // Occasion and Coverage labels for WhatsApp template
    const occLabel = occasions.find((o) => o.id === selectedOccasion)?.label || selectedOccasion;
    const covLabel = coverages.find((c) => c.id === selectedCoverage)?.label || selectedCoverage;
    const gstLabel = guestOptions.find((g) => g.id === selectedGuests)?.label || selectedGuests;

    const storyMotifsText = addStoryMotifs
      ? '\n• Custom Motifs: Yes (Proposal Scene, Skyline, Couple Portraits + 1-on-1 Consultation)'
      : '';

    const message = `Hi Neha, I customized a mehendi inquiry on your website:
• Occasion: ${occLabel}
• Coverage: ${covLabel}
• Gathering: ${gstLabel}${storyMotifsText}

Could you please share your availability and package details? My expected date is: [Enter Date] at [Location / City].`;

    const whatsAppUrl = buildWhatsAppUrl(artistProfile.contact.whatsAppNumber, message);

    return {
      durationText,
      conesText,
      advice,
      whatsAppUrl,
      occLabel,
      covLabel,
      gstLabel,
      addStoryMotifs,
    };
  }, [selectedOccasion, selectedCoverage, selectedGuests, addStoryMotifs]);

  return (
    <section id="customizer" className="py-16 md:py-24 bg-henna-bg/60 border-y border-henna-surface/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Planner"
          title="Customize Your Mehendi Experience"
          description="Tailor your occasion, desired coverage, and celebration size. Get an instant duration estimate and pre-filled WhatsApp inquiry in seconds."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Interactive Selectors */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Occasion */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-henna-gold text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-henna-text">
                  Select Your Occasion
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {occasions.map((item) => {
                  const isSelected = selectedOccasion === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedOccasion(item.id)}
                      className={cn(
                        'text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative',
                        isSelected
                          ? 'bg-henna-cream border-henna-gold ring-2 ring-henna-gold/40 shadow-sm'
                          : 'bg-white/60 border-henna-surface hover:bg-henna-cream/50'
                      )}
                    >
                      {item.badge && (
                        <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-henna-gold/15 text-henna-primary">
                          {item.badge}
                        </span>
                      )}
                      <div className="flex items-start gap-2.5">
                        <div
                          className={cn(
                            'w-5 h-5 rounded-full mt-0.5 border flex items-center justify-center shrink-0 transition-colors',
                            isSelected
                              ? 'border-henna-primary bg-henna-primary text-white'
                              : 'border-henna-muted/40 bg-white'
                          )}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-henna-text leading-tight">
                            {item.label}
                          </p>
                          <p className="text-xs text-henna-muted mt-1 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Coverage */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-henna-gold text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-henna-text">
                  Choose Preferred Coverage
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coverages.map((item) => {
                  const isSelected = selectedCoverage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCoverage(item.id)}
                      className={cn(
                        'text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative',
                        isSelected
                          ? 'bg-henna-cream border-henna-gold ring-2 ring-henna-gold/40 shadow-sm'
                          : 'bg-white/60 border-henna-surface hover:bg-henna-cream/50'
                      )}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className={cn(
                            'w-5 h-5 rounded-full mt-0.5 border flex items-center justify-center shrink-0 transition-colors',
                            isSelected
                              ? 'border-henna-primary bg-henna-primary text-white'
                              : 'border-henna-muted/40 bg-white'
                          )}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-henna-text leading-tight">
                            {item.label}
                          </p>
                          <p className="text-xs text-henna-muted mt-1 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Step 2 Add-On: Story Motifs Checkbox / Toggle */}
              <div className="mt-3.5">
                <label
                  onClick={() => setAddStoryMotifs((prev) => !prev)}
                  className={cn(
                    'flex items-start gap-3 p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none',
                    addStoryMotifs
                      ? 'bg-[#FFFDD0] border-[#800000] ring-2 ring-[#800000]/25 shadow-sm'
                      : 'bg-white/70 border-henna-surface hover:bg-[#FFFDD0]/60'
                  )}
                >
                  <div
                    className={cn(
                      'w-5 h-5 rounded-md mt-0.5 border flex items-center justify-center shrink-0 transition-all duration-150',
                      addStoryMotifs
                        ? 'border-[#800000] bg-[#800000] text-[#FFFDD0]'
                        : 'border-henna-muted/40 bg-white'
                    )}
                  >
                    {addStoryMotifs && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-henna-text">
                        Add Customized Story Motifs (Proposal Scene, Skyline, Couple Portraits)
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#800000]/10 text-[#800000]">
                        Bespoke Art
                      </span>
                    </div>
                    <p className="text-xs text-henna-muted mt-1 leading-relaxed">
                      Personalize your bridal mehendi with hand-drawn portraits, your first-date city skyline, proposal silhouettes, or hidden initials.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Step 3: Guest / Party Size */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-henna-gold text-white text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-henna-text">
                  Celebration Gathering Size
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {guestOptions.map((item) => {
                  const isSelected = selectedGuests === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedGuests(item.id)}
                      className={cn(
                        'text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer relative',
                        isSelected
                          ? 'bg-henna-cream border-henna-gold ring-2 ring-henna-gold/40 shadow-sm'
                          : 'bg-white/60 border-henna-surface hover:bg-henna-cream/50'
                      )}
                    >
                      {item.badge && (
                        <span className="absolute top-2.5 right-2.5 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-henna-gold/20 text-henna-primary">
                          {item.badge}
                        </span>
                      )}
                      <p className="font-semibold text-sm text-henna-text leading-tight">
                        {item.label}
                      </p>
                      <p className="text-xs text-henna-muted mt-1 leading-snug">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Calculated Estimate Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="rounded-3xl bg-white border-2 border-henna-gold/50 p-6 sm:p-8 shadow-xl shadow-henna-primary/5 space-y-6">
              <div className="border-b border-henna-surface/80 pb-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-henna-gold/15 text-[#9A7326] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Your Tailored Estimate
                </div>
                <h4 className="font-serif text-2xl font-semibold text-henna-text">
                  {estimates.occLabel}
                </h4>
                <p className="text-xs text-henna-muted mt-0.5">
                  Coverage: <strong className="text-henna-text">{estimates.covLabel}</strong> • Party:{' '}
                  <strong className="text-henna-text">{estimates.gstLabel}</strong>
                </p>
                {estimates.addStoryMotifs && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800000]/10 border border-[#800000]/25 text-[#800000] text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-henna-gold" />
                    <span>Story Motifs &amp; 1-on-1 Consultation Included</span>
                  </div>
                )}
              </div>

              {/* Dynamic Metrics */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-henna-cream/60 border border-henna-surface">
                  <div className="w-10 h-10 rounded-xl bg-henna-primary/10 text-henna-primary flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-henna-muted block uppercase tracking-wider font-semibold">
                      Estimated Application Time
                    </span>
                    <span className="font-serif text-base font-bold text-henna-text">
                      {estimates.durationText}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-henna-cream/60 border border-henna-surface">
                  <div className="w-10 h-10 rounded-xl bg-henna-olive/10 text-henna-olive flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-henna-muted block uppercase tracking-wider font-semibold">
                      Herbal Cones Provided
                    </span>
                    <span className="font-serif text-base font-bold text-henna-text">
                      {estimates.conesText}
                    </span>
                  </div>
                </div>

                {/* Customized Story Consultation Inclusions Callout */}
                {estimates.addStoryMotifs && (
                  <div className="p-3.5 rounded-2xl bg-[#FFFDD0] border border-[#800000]/30 text-xs text-[#800000] space-y-1 animate-in fade-in duration-200">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-4 h-4 text-[#800000] shrink-0" />
                      <span>Dedicated Pre-Wedding Story Consultation</span>
                    </div>
                    <p className="text-[11px] text-[#800000]/85 leading-relaxed pl-5.5">
                      Includes a <strong>1-on-1 design consultation</strong> with Neha to personalize your sketch with your proposal scene, city skyline, couple portraits, or custom wedding vows.
                    </p>
                  </div>
                )}
              </div>

              {/* Artist Pro-Tip Box */}
              <div className="p-3.5 rounded-2xl bg-[#FFF8EF] border border-henna-gold/40 text-xs text-henna-muted flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-henna-gold shrink-0 mt-0.5" />
                <span>
                  <strong className="text-henna-text font-semibold">Artist Recommendation:</strong>{' '}
                  {estimates.advice}
                </span>
              </div>

              {/* 1-Tap WhatsApp CTA */}
              <div className="pt-2">
                <a
                  href={estimates.whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-henna-whatsapp hover:bg-[#20bd5a] text-white font-medium text-sm sm:text-base shadow-lg shadow-henna-whatsapp/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] text-center"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Inquire This Package on WhatsApp</span>
                </a>
                <p className="text-[11px] text-center text-henna-muted mt-2">
                  Direct inquiry to Neha Shiyal ({artistProfile.contact.phoneDisplay})
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
