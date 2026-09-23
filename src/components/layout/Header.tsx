'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const defaultWaUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I visited your website and would like to ask about booking a mehendi appointment for [Occasion] on [Date].'
  );

  const navLinks = [
    { label: 'Gallery', href: '#gallery' },
    { label: 'Planner', href: '#customizer' },
    { label: 'Packages', href: '#services' },
    { label: 'Organic Henna', href: '#about' },
    { label: 'Aftercare', href: '#care-guide' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#F1DEC8]/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo & Artist Monogram */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-henna-primary text-white flex items-center justify-center font-serif text-xl font-bold shadow-md shadow-henna-primary/20 group-hover:scale-105 transition-transform">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-semibold text-henna-text tracking-tight group-hover:text-henna-primary transition-colors">
                {artistProfile.brandName}
              </span>
              <span className="text-[11px] tracking-widest uppercase text-henna-muted font-medium flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-henna-gold" />
                Bridal & Occasion Henna • Mumbai
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-henna-text hover:text-henna-primary transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-henna-gold hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop WhatsApp Action */}
          <div className="hidden sm:flex items-center gap-3.5">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-henna-cream border border-henna-surface">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-medium text-xs text-henna-muted">Accepting 2026–2027 Inquiries</span>
            </div>
            <Button
              href={defaultWaUrl}
              variant="whatsapp"
              size="sm"
              icon={
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              }
            >
              Book on WhatsApp
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg text-henna-text hover:bg-henna-cream transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-[#FFF8EF] border-b border-[#F1DEC8] px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-henna-text hover:bg-henna-cream hover:text-henna-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <Button
              href={defaultWaUrl}
              variant="whatsapp"
              size="md"
              className="w-full text-center"
              icon={
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              }
            >
              Chat on WhatsApp ({artistProfile.contact.phoneDisplay})
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
