import React from 'react';
import { Check, Clock, Sparkles } from 'lucide-react';
import { servicePackages } from '@/data/servicesData';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-henna-cream/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Packages & Pricing"
          title="Bespoke Services for Every Celebration"
          description="From complete royal bridal ensembles to fast, elegant designs for your wedding guests. Inquire directly on WhatsApp for customized package rates."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {servicePackages.map((pkg) => {
            const waUrl = buildWhatsAppUrl(
              artistProfile.contact.whatsAppNumber,
              pkg.whatsAppInquiryTemplate
            );

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                  pkg.isPopular
                    ? 'bg-[#FFF8EF] border-2 border-henna-gold shadow-md'
                    : 'bg-henna-surface/40 border border-[#E2CEB7] hover:border-henna-primary/40'
                }`}
              >
                {/* Popular Pill */}
                {pkg.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <Badge variant="gold" size="sm" icon={<Sparkles className="w-3 h-3" />}>
                      Most Requested
                    </Badge>
                  </div>
                )}

                <div>
                  {/* Title & Subtitle */}
                  <div className="mb-4">
                    <h3 className="font-serif text-2xl font-semibold text-henna-text mb-1">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-henna-muted leading-relaxed min-h-[32px]">
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Duration Badge */}
                  {pkg.duration && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-henna-cream border border-henna-surface text-xs text-henna-muted font-medium mb-4">
                      <Clock className="w-3.5 h-3.5 text-henna-gold" />
                      <span>{pkg.duration}</span>
                    </div>
                  )}

                  {/* Feature Checklist */}
                  <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-henna-text/90">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-4 h-4 rounded-full bg-henna-primary/10 text-henna-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="pt-4 border-t border-henna-surface/60">
                  <Button
                    href={waUrl}
                    variant={pkg.isPopular ? 'whatsapp' : 'outline'}
                    size="sm"
                    className="w-full text-center"
                    icon={
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                      </svg>
                    }
                  >
                    Inquire on WhatsApp
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
