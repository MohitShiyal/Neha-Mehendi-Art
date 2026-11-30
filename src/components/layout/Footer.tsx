import Link from 'next/link';
import { Phone, MapPin, Heart, Sparkles, Lock } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';

export const Footer: React.FC = () => {
  const defaultWaUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I visited your website and would like to ask about booking a mehendi appointment for [Occasion] on [Date].'
  );

  return (
    <footer className="bg-henna-cream border-t border-henna-surface/80 pt-16 pb-28 md:pb-16 text-henna-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-henna-surface">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#800000] text-[#FFFDD0] border border-[#800000] flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                N
              </div>
              <span className="font-serif text-2xl font-semibold text-henna-text">
                {artistProfile.brandName}
              </span>
            </div>
            <p className="text-henna-muted text-sm md:text-base leading-relaxed max-w-md">
              {artistProfile.tagline}. Handcrafting bespoke bridal, festive, and traditional mehendi designs using 100% freshly prepared organic henna paste.
            </p>
            <div className="flex items-start gap-2 text-sm text-henna-primary font-medium">
              <MapPin className="w-4 h-4 shrink-0 text-henna-gold mt-1" />
              <div className="space-y-1.5">
                <span>{artistProfile.location.travelRadiusNote}</span>
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {(artistProfile.location.keyZones || ['South Mumbai', 'Bandra', 'Juhu', 'Worli', 'Powai', 'Thane']).map((zone) => (
                    <span
                      key={zone}
                      className="px-2 py-0.5 rounded-md bg-[#800000]/8 border border-[#800000]/20 text-[11px] font-semibold text-[#800000]"
                    >
                      {zone}
                    </span>
                  ))}
                  <span className="px-2 py-0.5 rounded-md bg-henna-gold/15 border border-henna-gold/30 text-[11px] font-semibold text-henna-text">
                    ✈️ Destination Weddings
                  </span>
                </div>
              </div>
            </div>

            {/* Prestige Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800000]/10 border border-[#800000]/25 text-[#800000] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-henna-gold" />
                25+ Years of Royal Bridal Artistry
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#800000]/10 border border-[#800000]/25 text-[#800000] text-xs font-semibold">
                100% Organic Henna
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-henna-text flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-henna-gold" />
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-henna-muted">
              <li>
                <a href="#gallery" className="hover:text-henna-primary transition-colors">
                  Curated Gallery
                </a>
              </li>
              <li>
                <a href="#customizer" className="hover:text-henna-primary transition-colors">
                  Interactive Planner
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-henna-primary transition-colors">
                  Bridal & Festive Packages
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-henna-primary transition-colors">
                  The Organic Henna Promise
                </a>
              </li>
              <li>
                <a href="#care-guide" className="hover:text-henna-primary transition-colors">
                  Stain Aftercare Guide
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-henna-primary transition-colors">
                  Real Bride Reviews
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-henna-primary transition-colors">
                  Bridal FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-henna-primary transition-colors">
                  Direct Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-semibold text-henna-text">
              Direct Inquiries
            </h4>
            <div className="space-y-3">
              <a
                href={defaultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-henna-text hover:text-henna-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-henna-whatsapp/15 text-henna-whatsapp flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                  </svg>
                </div>
                <span>WhatsApp: {artistProfile.contact.phoneDisplay}</span>
              </a>

              <a
                href={`tel:${artistProfile.contact.phone}`}
                className="flex items-center gap-2.5 text-sm text-henna-text hover:text-henna-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-henna-primary/10 text-henna-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <span>Call: {artistProfile.contact.phoneDisplay}</span>
              </a>

              <a
                href={artistProfile.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-henna-text hover:text-henna-primary transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-henna-maroon/10 text-henna-maroon flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
                <span>Instagram: {artistProfile.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-henna-muted">
          <p>© {new Date().getFullYear()} {artistProfile.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-[11px] text-henna-muted/60 hover:text-henna-primary transition-colors flex items-center gap-1 font-medium"
            >
              <Lock className="w-3 h-3" />
              <span>Artist Portal</span>
            </Link>
            <span className="text-henna-surface">•</span>
            <p className="flex items-center gap-1">
              Handcrafted with <Heart className="w-3.5 h-3.5 text-henna-maroon fill-current inline" /> for brides & celebrations in Mumbai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
