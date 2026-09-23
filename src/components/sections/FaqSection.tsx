'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl, cn } from '@/lib/utils';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: 'How far in advance should I book my bridal mehendi?',
    answer:
      'Peak wedding dates and auspicious muhurats typically book out 2 to 4 months in advance. We recommend reaching out on WhatsApp as soon as your wedding or sangeet date is finalized so we can reserve your preferred date and timing.',
  },
  {
    question: 'Do you travel to venues across Mumbai and for destination weddings?',
    answer:
      'Yes, absolutely. Neha provides home and venue visits anywhere in Mumbai (South Mumbai, Western Suburbs, Central Mumbai, Navi Mumbai, and Thane). She is also available to travel across India and internationally for destination weddings upon prior arrangement.',
  },
  {
    question: 'Is your henna safe for sensitive skin and expectant mothers (Baby Showers)?',
    answer:
      '100% yes. We pride ourselves on using solely triple-sifted organic Sojat henna freshly steeped with therapeutic-grade eucalyptus essential oil, pure cane sugar, and lemon juice. There are strictly zero chemical additives, zero PPD, and zero artificial dyes, making it completely gentle and safe for pregnant mothers and sensitive skin.',
  },
  {
    question: 'When should bridal mehendi be applied before the wedding day?',
    answer:
      'The ideal schedule is 48 hours (2 days) prior to your wedding ceremony. Pure organic henna reveals a warm bright pumpkin color upon paste removal and naturally oxidizes to its deepest, dark mahogany tone over the next 40 to 48 hours—peaking perfectly on your wedding day photography.',
  },
  {
    question: 'Do you bring your own henna cones or do we need to provide them?',
    answer:
      'Neha prepares and brings all fresh organic cones, applicators, lemon-sugar sealant glaze, and aftercare oils. You do not need to purchase or mix anything; just relax and enjoy your mehendi session!',
  },
  {
    question: 'Can you handle large sangeet celebrations with 20 to 50+ guests?',
    answer:
      'Yes! For large wedding parties, sangeet nights, and corporate/festive gatherings, Neha can be accompanied by trusted, experienced assistant artists so that all your bridesmaids, family members, and guests receive fast, elegant designs without delay.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First FAQ open by default

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const genericWhatsAppUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I have a question about booking your mehendi services for an upcoming event.'
  );

  return (
    <section id="faqs" className="py-16 md:py-24 bg-henna-bg/60 border-t border-henna-surface/80 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Questions & Clarity"
          title="Frequently Asked Questions"
          description="Everything you need to know about booking, application timelines, organic ingredients, and destination travel."
        />

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={cn(
                  'rounded-2xl border transition-all duration-200 overflow-hidden',
                  isOpen
                    ? 'bg-henna-cream/90 border-henna-gold shadow-md'
                    : 'bg-white/80 border-henna-surface hover:bg-henna-cream/40'
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-medium text-henna-text leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full bg-henna-surface/60 flex items-center justify-center shrink-0 transition-transform duration-300 text-henna-primary',
                      isOpen && 'rotate-180 bg-henna-primary text-white'
                    )}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-henna-muted leading-relaxed border-t border-henna-surface/60 pt-3">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions prompt */}
        <div className="mt-12 p-6 rounded-3xl bg-henna-surface/30 border border-henna-surface text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-serif text-lg font-semibold text-henna-text">
              Have a specific question about your date?
            </h4>
            <p className="text-xs sm:text-sm text-henna-muted mt-0.5">
              Neha is happy to assist you directly with custom requirements.
            </p>
          </div>
          <a
            href={genericWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-henna-whatsapp hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-medium shadow-md transition-all duration-200 hover:scale-105 shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
