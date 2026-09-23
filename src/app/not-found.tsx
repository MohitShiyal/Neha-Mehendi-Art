import React from 'react';
import Link from 'next/link';
import { Home, Sparkles } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { buildWhatsAppUrl } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  const waUrl = buildWhatsAppUrl(
    artistProfile.contact.whatsAppNumber,
    'Hi Neha, I was browsing your website and had a question regarding your mehendi services.'
  );

  return (
    <div className="min-h-screen bg-henna-bg flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full rounded-3xl bg-henna-cream border-2 border-henna-surface p-8 sm:p-10 shadow-xl space-y-6">
        {/* Monogram */}
        <div className="w-16 h-16 rounded-full bg-henna-primary text-white flex items-center justify-center font-serif text-2xl font-bold mx-auto shadow-md">
          N
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-henna-primary block mb-2">
            Error 404
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-henna-text mb-3">
            Page Not Found
          </h1>
          <p className="text-sm text-henna-muted leading-relaxed">
            The page or design link you were looking for isn’t here, but Neha’s full bridal collection is just one tap away.
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 my-2">
          <span className="h-[1px] w-8 bg-henna-gold/50" />
          <Sparkles className="w-4 h-4 text-henna-gold" />
          <span className="h-[1px] w-8 bg-henna-gold/50" />
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button href="/" variant="primary" size="md" icon={<Home className="w-4 h-4" />}>
            Return Home
          </Button>
          <Button href={waUrl} variant="whatsapp" size="md">
            Ask on WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
}
