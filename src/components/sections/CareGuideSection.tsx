'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Droplets,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

interface Step {
  step: string;
  title: string;
  summary: string;
  icon: React.ReactNode;
}

const goldenSteps: Step[] = [
  {
    step: '01',
    title: 'Keep Paste for 6 to 8 Hours',
    summary:
      'The longer the paste remains sealed against your skin, the deeper the natural lawsone dye penetrates into the dermal layer. For brides, letting it rest overnight yields the richest stain.',
    icon: <Clock className="w-5 h-5 text-henna-primary" />,
  },
  {
    step: '02',
    title: 'Lemon & Sugar Glaze',
    summary:
      'Once the design is touch-dry, dab gently with a cotton pad soaked in warm lemon-sugar syrup. The sugar holds the paste securely while mild citric acid aids continuous dye release.',
    icon: <Droplets className="w-5 h-5 text-henna-gold" />,
  },
  {
    step: '03',
    title: 'Warm Clove (Laung) Fuming',
    summary:
      'A cherished traditional bridal secret! Heat a few cloves on a warm tawa and gently hover your hands over the aromatic fumes. Eugenol and soothing warmth trigger deep oxidation.',
    icon: <Flame className="w-5 h-5 text-amber-600" />,
  },
  {
    step: '04',
    title: 'Balm Seal & Zero Water',
    summary:
      'Never wash paste off with water! Flake it off gently using mustard oil or coconut balm. Keep completely away from water and soaps for the first 24 hours while oxidation peaks.',
    icon: <ShieldCheck className="w-5 h-5 text-henna-olive" />,
  },
];

const dos = [
  'Allow the paste to dry naturally; avoid artificial hair dryers.',
  'Keep your hands warm—warm skin absorbs henna pigment faster.',
  'Scrape off the dry flakes gently using a card or butter knife edge with oil.',
  'Apply mustard oil, coconut oil, or eucalyptus balm right after removal.',
  'Schedule your bridal mehendi exactly 48 hours prior to your wedding vows.',
];

const donts = [
  'DO NOT wash your mehendi with water or hand soaps for the first 24 hours.',
  'DO NOT schedule waxing, bleaching, or manicure scrubs after mehendi application.',
  'DO NOT touch raw lemon slices directly—dab gently with diluted sugar syrup.',
  'DO NOT use chemical quick-stain pastes or black henna which irritate skin.',
  'DO NOT panic if color is orange at first; pure organic henna takes 48 hours to mature.',
];

export const CareGuideSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dos' | 'donts'>('dos');

  return (
    <section id="care-guide" className="py-16 md:py-24 bg-henna-bg scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Bridal Aftercare Secrets"
          title="The Secret to Deep Mahogany Stains"
          description="A breathtaking mehendi stain is an art of patience. Here are the 4 traditional steps and essential do's & don'ts practiced by our brides for generations."
        />

        {/* 4 Golden Steps Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {goldenSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-3xl bg-henna-cream/60 border border-henna-surface p-6 relative flex flex-col justify-between hover:shadow-lg hover:border-henna-gold/60 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-3xl font-bold text-henna-gold/60">
                    {step.step}
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-white/80 border border-henna-surface flex items-center justify-center shadow-sm">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-serif text-lg font-semibold text-henna-text mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-henna-muted leading-relaxed">
                  {step.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Do's and Don'ts Panel */}
        <div className="rounded-3xl bg-white border-2 border-henna-surface overflow-hidden shadow-xl shadow-henna-primary/5">
          <div className="p-6 sm:p-8 bg-henna-cream border-b border-henna-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-henna-text">
                Post-Application Checklist
              </h3>
              <p className="text-xs sm:text-sm text-henna-muted mt-0.5">
                Essential care guidelines for brides and guests on application day
              </p>
            </div>

            {/* Toggle Switch */}
            <div className="inline-flex rounded-2xl bg-henna-surface/60 p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('dos')}
                className={cn(
                  'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5',
                  activeTab === 'dos'
                    ? 'bg-white text-henna-text shadow-sm'
                    : 'text-henna-muted hover:text-henna-text'
                )}
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What to Do</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('donts')}
                className={cn(
                  'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5',
                  activeTab === 'donts'
                    ? 'bg-white text-henna-text shadow-sm'
                    : 'text-henna-muted hover:text-henna-text'
                )}
              >
                <XCircle className="w-4 h-4 text-red-600" />
                <span>What to Avoid</span>
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'dos' ? (
              <div className="space-y-4">
                {dos.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 text-xs sm:text-sm text-henna-text"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {donts.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-rose-50/60 border border-rose-100 text-xs sm:text-sm text-henna-text"
                  >
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
