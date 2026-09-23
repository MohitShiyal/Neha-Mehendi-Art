import React from 'react';
import { Sparkles } from 'lucide-react';

export const MarqueeRibbon: React.FC = () => {
  const highlights = [
    'Royal Rajasthani Artistry',
    '100% Pure Organic Sojat Henna',
    '20+ Years Dedicated Craftsmanship',
    '1,500+ Brides Adorned',
    'Deep Mahogany Stain Guarantee',
    'Available Across Mumbai & Destinations',
    'Chemical-Free • Zero PPD',
    'Intricate Storytelling Motifs',
  ];

  return (
    <div className="w-full bg-[#F7EBDD] border-y border-[#E2CEB7] py-3.5 overflow-hidden shadow-inner select-none">
      <div className="animate-marquee flex items-center">
        {/* First Loop */}
        <div className="flex items-center shrink-0">
          {highlights.map((item, idx) => (
            <div key={`h1-${idx}`} className="flex items-center mx-4 md:mx-6">
              <span className="font-serif text-sm md:text-base font-medium text-henna-text tracking-wide whitespace-nowrap">
                {item}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-henna-gold ml-4 md:ml-6 shrink-0" />
            </div>
          ))}
        </div>

        {/* Duplicate Loop for Infinite Seamless Scrolling */}
        <div className="flex items-center shrink-0">
          {highlights.map((item, idx) => (
            <div key={`h2-${idx}`} className="flex items-center mx-4 md:mx-6">
              <span className="font-serif text-sm md:text-base font-medium text-henna-text tracking-wide whitespace-nowrap">
                {item}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-henna-gold ml-4 md:ml-6 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
