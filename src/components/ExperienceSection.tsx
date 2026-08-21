import React from 'react';
import { EXPERIENCES } from '../data/restaurantData';
import { ArrowUpRight } from 'lucide-react';

interface ExperienceSectionProps {
  onOpenReservation: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenReservation }) => {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-[#1B3022] text-[#FDFCF8] relative overflow-hidden border-b border-[#1B3022]/20">
      {/* Decorative Gold Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
                Curated Atmosphere
              </span>
            </div>
            <h2
              id="experience-headline"
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FDFCF8]"
            >
              Made for every kind of day.
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-[#ECE8DA] font-light max-w-md leading-relaxed">
            From the first espresso brewed at sunrise to unhurried dinners with loved ones, explore how we shape every hour at Bay Leaf Bistro.
          </p>
        </div>

        {/* 3 Premium Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.number}
              id={`experience-card-${exp.number}`}
              className="group relative bg-[#132419] border border-[#C5A059]/25 flex flex-col justify-between overflow-hidden transition-all duration-500 hover:border-[#C5A059] hover:-translate-y-1.5 shadow-xl rounded-sm"
            >
              {/* Card Image Container with Smooth Slow Zoom */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#0E1A12]">
                <img
                  src={exp.image}
                  alt={`${exp.title} at Bay Leaf Bistro Pune`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#132419] via-transparent to-black/20" />
                
                {/* Number Badge */}
                <div className="absolute top-4 left-4 bg-[#1B3022]/90 backdrop-blur-md px-3 py-1 border border-[#C5A059]/50 text-[#C5A059] font-sans text-xs tracking-widest font-bold rounded-sm">
                  {exp.number}
                </div>

                {/* Category Tag */}
                <div className="absolute top-4 right-4 bg-[#C5A059]/20 backdrop-blur-md px-2.5 py-1 border border-[#C5A059]/40 text-[#EAD8B1] font-sans text-[10px] tracking-widest uppercase font-semibold rounded-sm">
                  {exp.tag}
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                    {exp.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FDFCF8] group-hover:text-[#EAD8B1] transition-colors font-bold">
                    {exp.title}
                  </h3>
                  <p className="font-sans text-sm text-[#ECE8DA]/85 font-light leading-relaxed pt-1">
                    {exp.description}
                  </p>
                </div>

                {/* Micro CTA */}
                <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between text-xs text-[#C5A059] font-sans tracking-widest uppercase font-bold group-hover:text-[#EAD8B1]">
                  <span>Discover Moments</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Bottom Banner */}
        <div className="mt-16 p-8 bg-[#132419] border border-[#C5A059]/30 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-sm shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl sm:text-2xl text-[#FDFCF8] font-bold">
              Planning an afternoon gathering or celebration?
            </h4>
            <p className="text-xs sm:text-sm text-[#ECE8DA] font-light">
              We reserve special tables for work meetings, brunch parties, and quiet celebrations.
            </p>
          </div>
          <button
            id="experience-reserve-cta"
            onClick={onOpenReservation}
            className="whitespace-nowrap px-8 py-3.5 bg-[#C5A059] hover:bg-[#D6B575] text-white text-xs font-bold tracking-widest uppercase transition-colors rounded-sm shadow-md"
          >
            Reserve Your Spot
          </button>
        </div>
      </div>
    </section>
  );
};
