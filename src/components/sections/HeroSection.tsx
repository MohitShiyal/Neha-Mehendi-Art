'use client';

import React, { useRef, useEffect, useState } from 'react';
import { MapPin, Sparkles, ShieldCheck, HeartHandshake, Play, Pause } from 'lucide-react';
import { artistProfile } from '@/data/artistProfile';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Browser restricted autoplay until interaction
            setIsPlaying(false);
            const handleFirstInteraction = () => {
              video.play().then(() => setIsPlaying(true)).catch(() => {});
              window.removeEventListener('click', handleFirstInteraction);
              window.removeEventListener('touchstart', handleFirstInteraction);
            };
            window.addEventListener('click', handleFirstInteraction, { once: true });
            window.addEventListener('touchstart', handleFirstInteraction, { once: true });
          });
      }
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="relative overflow-hidden isolate pt-12 pb-16 md:pt-18 md:pb-24 lg:pt-24 lg:pb-32 bg-[#FFFDD0]">
      {/* Background Looping Video Container with Mobile In-App Browser Fallback Styling */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#FFFDD0]">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/hero/hero-bridal.jpg"
          className="w-full h-full object-cover object-center transform-gpu will-change-transform"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          <source src="/demo-video.mp4" type="video/mp4" />
        </video>

        {/* Translucent overlay: Keeps video prominently visible across the full screen while ensuring high text readability */}
        <div className="absolute inset-0 bg-[#FFFDD0]/45 md:bg-radial md:from-[#FFFDD0]/65 md:via-[#FFFDD0]/40 md:to-[#FFFDD0]/25" />

        {/* Soft edge blend masks */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#FFFDD0] via-[#FFFDD0]/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FFFDD0] via-[#FFFDD0]/70 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6 md:space-y-7">
          {/* Location & Status Badge + Video Live Pill */}
          <div className="inline-flex items-center gap-2 flex-wrap justify-center">
            <Badge variant="ochre" size="md" icon={<MapPin className="w-3.5 h-3.5 text-[#800000]" />}>
              Mumbai & Destination Weddings
            </Badge>
            <Badge variant="organic" size="md" icon={<ShieldCheck className="w-3.5 h-3.5 text-[#800000]" />}>
              100% Organic Henna
            </Badge>

            {/* Video Play/Pause Indicator pill */}
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDD0]/90 border border-[#800000]/30 text-[#800000] text-xs font-semibold backdrop-blur-md shadow-xs hover:bg-[#800000] hover:text-[#FFFDD0] transition-colors cursor-pointer"
              title={isPlaying ? "Pause background video" : "Play background video"}
            >
              {isPlaying ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#800000] animate-pulse" />
                  <span>Live Reel Playing</span>
                  <Pause className="w-3 h-3 ml-0.5 opacity-70" />
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Play Video</span>
                </>
              )}
            </button>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-henna-text tracking-tight leading-[1.12] drop-shadow-[0_2px_4px_rgba(255,253,208,0.9)]">
            25+ Years of Royal Bridal Artistry in Mumbai
          </h1>

          {/* Sub-headline */}
          <p className="text-henna-text text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-medium drop-shadow-[0_1px_2px_rgba(255,253,208,0.9)]">
            Welcome to the personal portfolio of <strong className="text-henna-text font-bold">{artistProfile.name}</strong> ({artistProfile.brandName}). With over 25 years of dedicated craftsmanship, bringing timeless royal Rajasthani detailing, sacred motifs, and deep mahogany stains to your wedding day and celebrations.
          </p>

          {/* Hook CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Button
              variant="ochre"
              size="lg"
              href="#gallery"
              icon={<Sparkles className="w-4 h-4 text-[#FFFDD0]" />}
              className="w-full sm:w-auto shadow-xl shadow-[#800000]/25"
            >
              Explore 3D Artistry Showcase
            </Button>
            <Button
              variant="secondary"
              size="lg"
              href="#customizer"
              icon={<HeartHandshake className="w-4 h-4 text-[#800000]" />}
              className="w-full sm:w-auto bg-[#FFFDD0]/95 backdrop-blur-md"
            >
              Plan Your Bridal Henna
            </Button>
          </div>

          {/* 3D Tactile Trust Counters */}
          <div className="pt-8 border-t border-[#800000]/25 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto">
            <div className="ui-3d-stat bg-[#FFFDD0]/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 border-2 border-[#800000]/25 text-center shadow-xs">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-primary block">
                {artistProfile.yearsOfExperience}+
              </span>
              <span className="text-[11px] sm:text-xs text-henna-muted font-semibold uppercase tracking-wider block mt-0.5">
                Years Artistry
              </span>
            </div>
            <div className="ui-3d-stat bg-[#FFFDD0]/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 border-2 border-[#800000]/25 text-center shadow-xs">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-maroon block">
                1,500+
              </span>
              <span className="text-[11px] sm:text-xs text-henna-muted font-semibold uppercase tracking-wider block mt-0.5">
                Brides Adorned
              </span>
            </div>
            <div className="ui-3d-stat bg-[#FFFDD0]/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 border-2 border-[#800000]/25 text-center shadow-xs">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-henna-gold block">
                100%
              </span>
              <span className="text-[11px] sm:text-xs text-henna-muted font-semibold uppercase tracking-wider block mt-0.5">
                Pure Organic
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
