import React, { useState, useRef } from 'react';
import { ChevronDown, Sparkles, Play, Film, X } from 'lucide-react';
import { RESTAURANT_INFO, BISTRO_VIDEOS } from '../data/restaurantData';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoBgError, setVideoBgError] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  const heroVideo = BISTRO_VIDEOS[0];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#132419] text-[#FDFCF8]"
    >
      {/* Background Video / Ambient Cinema with Image Fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!videoBgError ? (
          <video
            ref={heroVideoRef}
            src="https://assets.mixkit.co/videos/preview/mixkit-barista-making-a-cappuccino-in-a-coffee-shop-41480-large.mp4"
            poster="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=85"
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoBgError(true)}
            className="w-full h-full object-cover object-center brightness-[0.38] contrast-[1.15] scale-105"
          />
        ) : (
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2000&q=85"
            alt="Bay Leaf Bistro Ambience in Baner Pune"
            className="w-full h-full object-cover object-center scale-105 brightness-[0.38] contrast-[1.15]"
          />
        )}

        {/* Layered cinematic radial vignette & brand color overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#132419] via-[#1B3022]/70 to-[#0E1A12]/85 mix-blend-multiply" />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      {/* Decorative Gold Grain Lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A059]/40 to-transparent z-10" />
      <div className="absolute left-6 md:left-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-[#C5A059]/20 to-transparent hidden sm:block z-10 pointer-events-none" />
      <div className="absolute right-6 md:right-12 inset-y-0 w-px bg-gradient-to-b from-transparent via-[#C5A059]/20 to-transparent hidden sm:block z-10 pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 py-32 sm:py-40 text-center flex flex-col items-center">
        
        {/* Location & Status Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1B3022]/90 border border-[#C5A059]/50 text-[#EAD8B1] text-[11px] sm:text-xs font-sans tracking-[0.25em] uppercase mb-8 backdrop-blur-md animate-fade-in shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span className="font-medium text-[#FDFCF8]">Open Daily</span>
          <span className="text-[#C5A059]/60">·</span>
          <span>8:00 AM – 10:00 PM</span>
          <span className="text-[#C5A059]/60">·</span>
          <span className="text-[#C5A059] font-bold">Baner, Pune</span>
        </div>

        {/* Main Headline */}
        <h1
          id="hero-headline"
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold tracking-tight text-white leading-[1.06] mb-6 max-w-4xl"
        >
          Come for the flavour.
          <span className="block italic font-normal text-[#C5A059] mt-2 sm:mt-3">
            Stay for the feeling.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p
          id="hero-subtitle"
          className="font-sans text-base sm:text-lg md:text-xl text-white/85 font-light max-w-2xl mx-auto leading-relaxed mb-10 text-balance tracking-wide"
        >
          {RESTAURANT_INFO.subTagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
          <a
            id="hero-explore-menu-btn"
            href="#menu"
            className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] hover:bg-[#D6B575] text-white font-sans font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 rounded-sm shadow-xl shadow-black/40 flex items-center justify-center gap-2 group"
          >
            <span>Explore The Menu</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>

          <button
            id="hero-book-table-btn"
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 border border-[#C5A059] bg-[#1B3022]/80 hover:bg-[#C5A059] text-white hover:text-[#1B3022] font-sans font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 rounded-sm backdrop-blur-sm flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#C5A059] group-hover:text-[#1B3022]" />
            <span>Book A Table</span>
          </button>

          <button
            id="hero-watch-tour-btn"
            onClick={() => setIsVideoModalOpen(true)}
            className="w-full sm:w-auto px-6 py-4 border border-white/20 bg-black/40 hover:bg-black/70 hover:border-[#C5A059] text-white font-sans font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 rounded-sm backdrop-blur-sm flex items-center justify-center gap-2"
          >
            <Play className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
            <span>Watch Bistro Reel</span>
          </button>
        </div>

        {/* Ambient Bistro Attributes / Floating Indicators */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 pt-8 border-t border-[#C5A059]/20 w-full max-w-3xl text-left">
          <div className="flex flex-col border-l sm:border-l-0 pl-3 sm:pl-0 border-[#C5A059]/30">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-bold">Specialty Coffee</span>
            <span className="font-serif text-base sm:text-lg text-[#FDFCF8] font-semibold">100% Arabica Roast</span>
          </div>
          <div className="flex flex-col border-l sm:border-l-0 pl-3 sm:pl-0 border-[#C5A059]/30">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-bold">Bakery & Breads</span>
            <span className="font-serif text-base sm:text-lg text-[#FDFCF8] font-semibold">36-Hr Sourdough</span>
          </div>
          <div className="flex flex-col border-l sm:border-l-0 pl-3 sm:pl-0 border-[#C5A059]/30">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-bold">Dining Style</span>
            <span className="font-serif text-base sm:text-lg text-[#FDFCF8] font-semibold">All-Day Continental</span>
          </div>
          <div className="flex flex-col border-l sm:border-l-0 pl-3 sm:pl-0 border-[#C5A059]/30">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-bold">Hospitality</span>
            <span className="font-serif text-base sm:text-lg text-[#FDFCF8] font-semibold">Baner Sanctuary</span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        id="hero-scroll-indicator"
        href="#story"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/70 hover:text-[#C5A059] transition-colors group focus:outline-none"
        aria-label="Scroll to discover story"
      >
        <span className="text-[9px] tracking-widest-plus uppercase font-sans font-semibold">
          Scroll to discover
        </span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#C5A059]" />
      </a>

      {/* Hero Video Lightbox Modal */}
      {isVideoModalOpen && (
        <div
          id="hero-video-modal"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setIsVideoModalOpen(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsVideoModalOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-all z-50"
            aria-label="Close video"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Container */}
          <div
            className="w-full max-w-4xl bg-[#0E1A12] border border-[#C5A059]/40 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <video
                src={heroVideo.videoUrl}
                poster={heroVideo.posterImage}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video Details */}
            <div className="p-6 bg-[#132419] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#C5A059]/20">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-sans font-bold">
                  ✦ {heroVideo.category} · Baner, Pune
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  {heroVideo.title}
                </h3>
                <p className="text-xs text-[#ECE8DA]/80 font-light max-w-xl">
                  {heroVideo.description}
                </p>
              </div>

              <button
                onClick={() => {
                  setIsVideoModalOpen(false);
                  onOpenReservation();
                }}
                className="px-6 py-3 bg-[#C5A059] text-white hover:bg-[#D6B575] text-xs uppercase font-sans font-bold tracking-widest rounded-sm shrink-0 transition-colors"
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
