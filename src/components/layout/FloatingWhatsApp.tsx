'use client';

import React from 'react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';

export const FloatingWhatsApp: React.FC = () => {
  const waUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I saw your mehendi portfolio and would like to ask about availability and booking for [Occasion] on [Date].'
  );

  return (
    <>
      {/* Desktop / Tablet Floating Pill */}
      <aside
        aria-label="Quick contact"
        className="fixed bottom-6 right-6 z-50 hidden sm:flex items-center"
      >
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-henna-whatsapp hover:bg-[#1fa84f] text-white px-5 py-3.5 rounded-full shadow-lg shadow-black/15 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          aria-label="Book on WhatsApp with Neha Mehendi Artist"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
          <span className="text-sm font-semibold tracking-wide">
            Book on WhatsApp
          </span>
        </a>
      </aside>

      {/* Mobile Sticky Bottom Action Bar */}
      <aside
        aria-label="Mobile quick booking"
        className="fixed bottom-0 inset-x-0 z-50 sm:hidden bg-[#FFF8EF]/95 backdrop-blur-md border-t border-[#F1DEC8] px-4 py-3 shadow-[0_-4px_20px_rgba(47,26,18,0.1)] flex items-center gap-3"
      >
        <a
          href={`tel:${artistProfile.contact.phone}`}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F1DEC8] text-[#8A3F24] font-medium py-3 rounded-full text-sm border border-[#E2CEB7] active:scale-95 transition-all"
        >
          <span>Call Now</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[2] inline-flex items-center justify-center gap-2 bg-henna-whatsapp text-white font-semibold py-3 rounded-full text-sm shadow-md active:scale-95 transition-all"
        >
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
          </svg>
          <span>Book on WhatsApp</span>
        </a>
      </aside>
    </>
  );
};
