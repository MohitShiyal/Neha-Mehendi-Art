import { Phone, MapPin, Clock, MessageSquare, Sparkles } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export const ContactSection: React.FC = () => {
  const defaultWaUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I visited your website and would like to ask about booking a mehendi appointment for [Occasion] on [Date].'
  );

  return (
    <section id="contact" className="py-16 md:py-24 bg-henna-bg scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Direct Inquiries"
          title="Get in Touch with Mrs. Neha"
          description="Dates fill up quickly during peak wedding and festive seasons. Inquire directly on WhatsApp or call to check availability for your special date."
        />

        <div className="rounded-3xl bg-henna-cream border-2 border-henna-surface p-8 sm:p-12 shadow-xl shadow-henna-text/5 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 rounded-full bg-henna-primary/10 text-henna-primary flex items-center justify-center mx-auto mb-2">
              <MessageSquare className="w-8 h-8" />
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-medium text-henna-text">
              Direct & Friendly WhatsApp Booking
            </h3>

            <p className="text-henna-muted text-base sm:text-lg leading-relaxed">
              Skip lengthy forms! Tap below to open a direct WhatsApp chat with Mrs. Neha. Simply share your occasion, expected date, and location to receive instant availability and package details.
            </p>

            {/* Main Conversion CTA */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={defaultWaUrl}
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto shadow-xl"
                icon={
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                  </svg>
                }
              >
                Chat on WhatsApp ({artistProfile.contact.phoneDisplay})
              </Button>

              <Button
                href={`tel:${artistProfile.contact.phone}`}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                icon={<Phone className="w-5 h-5" />}
              >
                Call: {artistProfile.contact.phoneDisplay}
              </Button>
            </div>

            {/* Service Zones & Travel Radius */}
            <div className="pt-6 border-t border-henna-surface/80 space-y-3">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-henna-text font-medium">
                <div className="flex items-center gap-1.5 text-henna-primary">
                  <MapPin className="w-4 h-4 text-henna-gold shrink-0" />
                  <span className="font-semibold">Key Mumbai Service Zones:</span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {(artistProfile.location.keyZones || ['South Mumbai', 'Bandra', 'Juhu', 'Worli', 'Powai', 'Thane']).map((zone) => (
                    <span
                      key={zone}
                      className="px-2.5 py-0.5 rounded-full bg-white/80 border border-henna-surface text-xs font-semibold text-henna-text"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#800000]/10 border border-[#800000]/25 text-[#800000] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-henna-gold" />
                <span>Available for Destination Weddings Worldwide</span>
              </div>
            </div>

            {/* Alternative Instagram Link */}
            <div className="pt-4 border-t border-henna-surface/80 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-henna-muted">
              <a
                href={artistProfile.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-henna-maroon hover:underline font-medium"
              >
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Follow {artistProfile.contact.instagramHandle} on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
