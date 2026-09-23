'use client';

import React, { useState } from 'react';
import { Sparkles, Clock, Droplets, Sun, Flame, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineStage {
  id: string;
  timeLabel: string;
  tag: string;
  colorName: string;
  swatchHex: string;
  textColor: string;
  description: string;
  careTip: string;
  icon: React.ReactNode;
}

export const StainTimeline: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(2); // Default to Peak 48 Hours

  const stages: TimelineStage[] = [
    {
      id: 'fresh',
      timeLabel: 'Hour 0 (Paste Removed)',
      tag: 'Initial Reveal',
      colorName: 'Warm Pumpkin Orange',
      swatchHex: '#D35400',
      textColor: 'text-[#D35400]',
      description:
        'When 100% pure organic henna paste is gently flaked off, the skin reveals a delicate, vibrant orange hue. This natural tone proves that absolutely zero harmful synthetic dyes or chemical blackeners were used.',
      careTip: 'Never wash with water! Scrape off gently and seal with natural balm or lemon-sugar glaze.',
      icon: <Sun className="w-5 h-5 text-amber-500" />,
    },
    {
      id: '24hr',
      timeLabel: '24 Hours Later',
      tag: 'Natural Oxidation',
      colorName: 'Rich Terracotta Amber',
      swatchHex: '#8A3F24',
      textColor: 'text-henna-primary',
      description:
        'As atmospheric oxygen reacts with natural lawsone molecules from the steeped Sojat henna leaves, the pigment deepens dramatically into a warm, rich terracotta amber shade.',
      careTip: 'Keep hands warm and dry. Avoid soaps, dishwashing, or harsh detergents during the first 24 hours.',
      icon: <Flame className="w-5 h-5 text-orange-600" />,
    },
    {
      id: '48hr',
      timeLabel: '48 Hours (Wedding Day)',
      tag: 'Peak Grandeur',
      colorName: 'Deep Royal Mahogany',
      swatchHex: '#4A150E',
      textColor: 'text-[#4A150E]',
      description:
        'The stain reaches its zenith—a breathtaking, deep dark mahogany with intense stain depth that creates striking contrast against bridal attire and looks luminous in wedding photography.',
      careTip: 'For best results, schedule your bridal mehendi 48 hours prior to your wedding ceremony!',
      icon: <Sparkles className="w-5 h-5 text-henna-gold" />,
    },
  ];

  const current = stages[activeStageIndex];

  return (
    <div className="rounded-3xl bg-[#FFF8EF] border-2 border-henna-gold/40 p-6 sm:p-8 lg:p-10 shadow-xl shadow-henna-primary/5">
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-henna-gold/15 text-[#9A7326] text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Color Journey
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-henna-text">
          How 100% Organic Henna Darkens
        </h3>
        <p className="text-xs sm:text-sm text-henna-muted mt-1.5">
          Tap each stage to see how pure henna matures into its signature deep dark mahogany stain.
        </p>
      </div>

      {/* 3 Step Stage Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {stages.map((stage, idx) => {
          const isActive = activeStageIndex === idx;
          return (
            <button
              key={stage.id}
              onClick={() => setActiveStageIndex(idx)}
              className={cn(
                'rounded-2xl p-4 text-left transition-all duration-300 border cursor-pointer relative overflow-hidden',
                isActive
                  ? 'bg-henna-cream border-henna-gold shadow-md scale-102 ring-2 ring-henna-gold/30'
                  : 'bg-henna-surface/20 border-henna-surface hover:bg-henna-surface/50'
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold tracking-wider uppercase text-henna-muted">
                  {stage.tag}
                </span>
                <div
                  className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                  style={{ backgroundColor: stage.swatchHex }}
                />
              </div>
              <p className="font-serif text-base font-semibold text-henna-text leading-tight">
                {stage.timeLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive Stage Visualizer Display */}
      <div className="rounded-2xl bg-henna-cream border border-[#E2CEB7] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8 transition-all duration-300">
        {/* Animated Color Swatch Disk */}
        <div className="relative shrink-0 flex items-center justify-center">
          <div
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-full shadow-2xl transition-all duration-700 ease-out flex items-center justify-center border-4 border-white/80"
            style={{
              backgroundColor: current.swatchHex,
              boxShadow: `0 12px 35px ${current.swatchHex}50`,
            }}
          >
            <div className="text-center text-white p-2">
              <span className="text-[11px] uppercase tracking-wider block opacity-80 font-mono">
                Stage {activeStageIndex + 1}/3
              </span>
              <span className="font-serif text-xs sm:text-sm font-semibold block leading-tight">
                {current.colorName}
              </span>
            </div>
          </div>
        </div>

        {/* Stage Content */}
        <div className="space-y-3 flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2">
            {current.icon}
            <span className={cn('text-sm font-semibold tracking-wide', current.textColor)}>
              {current.colorName}
            </span>
          </div>

          <p className="text-sm sm:text-base text-henna-text/90 leading-relaxed">
            {current.description}
          </p>

          <div className="pt-2 border-t border-[#E2CEB7]/70 flex items-start gap-2 text-xs sm:text-sm text-henna-muted bg-white/40 p-3 rounded-xl">
            <span className="font-semibold text-henna-primary shrink-0">🌿 Care Tip:</span>
            <span>{current.careTip}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
