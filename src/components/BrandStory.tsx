import React from 'react';
import { Coffee, Utensils, Users, Moon, Sun, Heart, Sparkles, MapPin } from 'lucide-react';
import { RESTAURANT_INFO, BRAND_STATS } from '../data/restaurantData';

export const BrandStory: React.FC = () => {
  const occasions = [
    { title: 'Morning Coffee', desc: 'Slow manual pour-overs & single origin espresso to start your day.', icon: Sun },
    { title: 'Artisanal Breakfast', desc: 'Poached farm eggs, golden brioche & 36-hr sourdough toasts.', icon: Coffee },
    { title: 'Leisurely Lunch', desc: 'Hand-rolled fettuccine, fresh risottos & crisp seasonal salads.', icon: Utensils },
    { title: 'Evening Conversations', desc: 'Intimate lighting, artisanal teas & desserts to linger over.', icon: Moon },
    { title: 'Family Dining', desc: 'Generous artisanal platters crafted for sharing memories.', icon: Heart },
    { title: 'Casual Meetings', desc: 'Calm acoustic corners and natural light in Baner.', icon: Users },
  ];

  return (
    <section id="story" className="py-24 sm:py-32 bg-[#FDFCF8] text-[#1B3022] relative overflow-hidden border-b border-[#1B3022]/10">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B3022]/5 rounded-full blur-3xl pointer-events-none -ml-32 -mb-32" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-[#C5A059]" />
          <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
            Our Philosophy · Baner, Pune
          </span>
        </div>

        {/* Editorial Layout: Text & Image Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Story Content */}
          <div className="lg:col-span-7 space-y-8">
            <h2
              id="story-headline"
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B3022] leading-[1.12]"
            >
              A table made for <span className="italic font-normal text-[#C5A059]">lingering.</span>
            </h2>

            <div className="space-y-5 text-base sm:text-lg text-[#1B3022]/80 font-light leading-relaxed">
              <p>
                Tucked in the leafy, vibrant pulse of Baner, Pune, <strong className="font-semibold text-[#1B3022]">Bay Leaf Bistro</strong> was born out of a simple, uncompromising desire: to create a sanctuary where time slows down, coffee is treated with reverence, and every plate tells a story of craftsmanship.
              </p>
              <p>
                We believe dining should never be rushed. Whether you are settling in with a book under the sunlit courtyard in the morning, sharing handcrafted sourdough and handmade pasta over lunch, or enjoying an unhurried dinner conversation as the sun sets over Pune, your seat is always prepared with warmth.
              </p>
            </div>

            {/* Geometric Opening / Closing Balance Bar */}
            <div className="flex gap-8 items-center py-2">
              <div className="text-left">
                <span className="block font-serif text-2xl font-bold text-[#1B3022]">08:00 AM</span>
                <span className="text-[10px] uppercase tracking-widest text-[#1B3022]/60 font-semibold">Opening</span>
              </div>
              <div className="w-[1px] h-8 bg-[#1B3022]/20" />
              <div className="text-left">
                <span className="block font-serif text-2xl font-bold text-[#1B3022]">10:00 PM</span>
                <span className="text-[10px] uppercase tracking-widest text-[#1B3022]/60 font-semibold">Closing</span>
              </div>
              <div className="w-[1px] h-8 bg-[#1B3022]/20 hidden sm:block" />
              <div className="text-left hidden sm:block">
                <span className="block font-serif text-2xl font-bold text-[#C5A059]">Baner - 05</span>
                <span className="text-[10px] uppercase tracking-widest text-[#1B3022]/60 font-semibold">Location</span>
              </div>
            </div>

            {/* Occasion Badges */}
            <div className="pt-2">
              <span className="text-xs uppercase tracking-[0.2em] font-sans font-bold text-[#1B3022] block mb-4">
                Designed for every moment of connection:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {occasions.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#F6F4EB] border border-[#1B3022]/10 hover:border-[#C5A059] transition-all rounded-sm group"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-3.5 h-3.5 text-[#C5A059] group-hover:text-[#1B3022] transition-colors" />
                        <h3 className="font-serif text-sm font-semibold text-[#1B3022]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#1B3022]/70 line-clamp-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stats Band */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#1B3022]/10">
              {BRAND_STATS.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#1B3022]">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-sans tracking-wider uppercase text-[#C5A059] font-bold mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Large Premium Editorial Photography */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10">
              {/* Main Image Frame */}
              <div className="relative overflow-hidden border border-[#1B3022]/15 p-2 sm:p-3 bg-[#F6F4EB] shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1000&q=85"
                  alt="Bay Leaf Bistro Baner Pune Interior & Dining Space"
                  className="w-full h-[450px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Antique Gold Accent Card */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 bg-[#1B3022] text-[#FDFCF8] p-5 sm:p-6 border border-[#C5A059]/50 shadow-2xl max-w-xs hidden sm:block">
                <div className="flex items-center gap-2 mb-2 text-[#C5A059]">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] tracking-[0.25em] uppercase font-bold">The Bistro Standard</span>
                </div>
                <p className="font-serif text-sm italic text-[#EAD8B1] leading-snug">
                  "Generous plates, single-origin roasts, and hospitality that feels like home."
                </p>
                <div className="flex items-center gap-1.5 mt-3 text-[11px] text-[#ECE8DA]">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Baner, Pune - 411045</span>
                </div>
              </div>
            </div>

            {/* Subtle decorative offset border */}
            <div className="absolute -inset-2 sm:-inset-4 border border-[#C5A059]/30 -z-0 translate-x-3 translate-y-3 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
};
