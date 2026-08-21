import React, { useState, useEffect } from 'react';
import { REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { Star, ChevronLeft, ChevronRight, Quote, Info, ExternalLink } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section
      id="reviews"
      className="py-24 sm:py-32 bg-[#1B3022] text-[#FDFCF8] relative overflow-hidden border-b border-[#1B3022]/20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Background Geometry */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header with Demo Disclosure */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#132419] border border-[#C5A059]/30 text-[#C5A059] text-[10px] tracking-widest uppercase font-sans font-bold rounded-sm">
            <Info className="w-3 h-3" />
            <span>Showcase & Guest Impressions · DEMO CONTENT</span>
          </div>

          <h2
            id="reviews-headline"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FDFCF8]"
          >
            Words from the Table
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-[#ECE8DA] font-light">
            Crafted for the patrons of Baner, Pune.
          </p>
        </div>

        {/* Carousel Card */}
        <div className="relative bg-[#132419] border border-[#C5A059]/30 p-8 sm:p-12 lg:p-16 shadow-2xl rounded-sm">
          
          {/* Decorative Quote Mark */}
          <div className="absolute top-6 left-6 text-[#C5A059]/20">
            <Quote className="w-12 h-12 sm:w-16 sm:h-16 rotate-180" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto min-h-[220px] justify-center">
            
            {/* 5-Star Rating */}
            <div className="flex items-center gap-1 text-[#C5A059]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#C5A059] text-[#C5A059]" />
              ))}
            </div>

            {/* Review Highlight */}
            <div className="text-xs sm:text-sm font-sans tracking-widest uppercase text-[#C5A059] font-bold">
              "{currentReview.highlight}"
            </div>

            {/* Main Review Quote */}
            <blockquote
              key={currentReview.id}
              className="font-serif text-xl sm:text-2xl md:text-3xl text-[#FDFCF8] leading-snug font-normal italic animate-fade-in"
            >
              "{currentReview.review}"
            </blockquote>

            {/* Reviewer Details */}
            <div className="pt-4 border-t border-[#C5A059]/20 w-48 mx-auto">
              <div className="font-sans font-bold text-sm sm:text-base text-[#FDFCF8]">
                {currentReview.name}
              </div>
              <div className="text-xs text-[#C5A059] font-sans font-medium">
                {currentReview.location} · {currentReview.date}
              </div>
            </div>

          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-between absolute inset-x-4 sm:inset-x-6 top-1/2 -translate-y-1/2 pointer-events-none">
            <button
              id="reviews-prev-btn"
              onClick={prevSlide}
              className="p-2.5 sm:p-3 rounded-full bg-[#1B3022]/90 border border-[#C5A059]/40 text-[#FDFCF8] hover:text-[#C5A059] hover:border-[#C5A059] transition-colors pointer-events-auto"
              aria-label="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="reviews-next-btn"
              onClick={nextSlide}
              className="p-2.5 sm:p-3 rounded-full bg-[#1B3022]/90 border border-[#C5A059]/40 text-[#FDFCF8] hover:text-[#C5A059] hover:border-[#C5A059] transition-colors pointer-events-auto"
              aria-label="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                id={`reviews-dot-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  currentIndex === idx ? 'w-8 bg-[#C5A059]' : 'w-2 bg-[#C5A059]/30 hover:bg-[#C5A059]/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Google Reviews Direct Link & Prompt Notice */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#ECE8DA] p-4 bg-[#132419]/80 border border-[#C5A059]/20 gap-3 rounded-sm">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>⭐ <strong>4.9 Rating</strong> on Google Maps (Baner, Pune)</span>
          </div>
          
          <a
            id="reviews-google-maps-link"
            href={RESTAURANT_INFO.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-[#EAD8B1] transition-colors font-bold uppercase tracking-wider"
          >
            <span>Review Us on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
