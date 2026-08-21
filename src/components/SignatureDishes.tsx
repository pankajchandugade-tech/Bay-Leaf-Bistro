import React, { useState } from 'react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { Sparkles, ArrowRight } from 'lucide-react';
import { MenuItem } from '../types';

interface SignatureDishesProps {
  onViewAllDishes: () => void;
}

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ onViewAllDishes }) => {
  const [activeDish, setActiveDish] = useState<MenuItem>(SIGNATURE_DISHES[0]);

  return (
    <section id="signatures" className="py-24 sm:py-32 bg-[#F6F4EB] text-[#1B3022] relative overflow-hidden border-b border-[#1B3022]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Split Screen Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Cinematic Food Photograph with Dynamic Selection */}
          <div className="lg:col-span-6 relative">
            <div className="relative group">
              {/* Outer Decorative Gold Border */}
              <div className="relative bg-[#1B3022] p-3 shadow-2xl border border-[#C5A059]/50 rounded-sm">
                <div className="relative h-[420px] sm:h-[500px] w-full overflow-hidden bg-black">
                  <img
                    key={activeDish.id}
                    src={activeDish.image || 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85'}
                    alt={`${activeDish.name} at Bay Leaf Bistro Baner`}
                    className="w-full h-full object-cover object-center transition-all duration-700 animate-fade-in filter brightness-95 group-hover:scale-105"
                  />
                  
                  {/* Floating Price & Badge */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#132419]/95 backdrop-blur-md border border-[#C5A059]/40 text-[#FDFCF8] flex items-center justify-between rounded-sm">
                    <div>
                      <div className="flex items-center gap-2">
                        {activeDish.isVeg ? (
                          <span className="w-3.5 h-3.5 border border-emerald-500 flex items-center justify-center p-0.5" title="Vegetarian">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                          </span>
                        ) : (
                          <span className="w-3.5 h-3.5 border border-rose-500 flex items-center justify-center p-0.5" title="Non-Vegetarian">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
                          </span>
                        )}
                        <span className="text-[10px] tracking-widest uppercase text-[#C5A059] font-sans font-bold">
                          {activeDish.category}
                        </span>
                      </div>
                      <h4 className="font-serif text-lg text-[#FDFCF8] mt-0.5 font-bold">
                        {activeDish.name}
                      </h4>
                    </div>

                    <div className="text-right">
                      <span className="font-serif text-2xl font-bold text-[#C5A059]">
                        ₹{activeDish.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Offset Accent Lines */}
              <div className="absolute -inset-3 border border-[#1B3022]/20 -z-10 translate-x-3 translate-y-3 pointer-events-none hidden sm:block" />
            </div>

            {/* Thumbnail Selectors */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 mt-4">
              {SIGNATURE_DISHES.map((dish) => {
                const isSelected = activeDish.id === dish.id;
                return (
                  <button
                    key={dish.id}
                    id={`select-dish-${dish.id}`}
                    onClick={() => setActiveDish(dish)}
                    className={`relative p-1.5 border transition-all text-left group overflow-hidden rounded-sm ${
                      isSelected
                        ? 'border-[#C5A059] bg-[#1B3022] text-white shadow-md'
                        : 'border-[#1B3022]/15 bg-white/80 hover:border-[#C5A059]'
                    }`}
                  >
                    <div className="h-14 sm:h-16 w-full overflow-hidden mb-1.5">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <span className={`block text-[10px] font-sans font-medium line-clamp-1 ${isSelected ? 'text-[#C5A059]' : 'text-[#1B3022]'}`}>
                      {dish.name}
                    </span>
                    <span className={`block text-[11px] font-serif font-bold ${isSelected ? 'text-white' : 'text-[#C5A059]'}`}>
                      ₹{dish.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Editorial Food Manifesto & Featured Dishes List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C5A059]" />
                <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
                  Kitchen Highlights
                </span>
              </div>
              <h2
                id="signature-headline"
                className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B3022] leading-[1.12]"
              >
                Comfort, with a little <span className="italic font-normal text-[#C5A059]">character.</span>
              </h2>
              <p className="font-sans text-base sm:text-lg text-[#1B3022]/80 font-light leading-relaxed">
                Every recipe is an exploration of texture and honest seasoning—from fresh handmade pastas and crisp sourdough to slow-steeped cold brews and classic Italian tiramisu.
              </p>
            </div>

            {/* Interactive Menu Highlight List */}
            <div className="space-y-4">
              {SIGNATURE_DISHES.map((dish) => {
                const isSelected = activeDish.id === dish.id;
                return (
                  <div
                    key={dish.id}
                    id={`signature-item-${dish.id}`}
                    onClick={() => setActiveDish(dish)}
                    className={`cursor-pointer p-4 sm:p-5 transition-all border rounded-sm ${
                      isSelected
                        ? 'bg-[#1B3022] text-[#FDFCF8] border-[#C5A059] shadow-lg translate-x-1 sm:translate-x-2'
                        : 'bg-white/80 text-[#1B3022] border-[#1B3022]/10 hover:border-[#C5A059] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-serif text-lg sm:text-xl font-bold">
                            {dish.name}
                          </span>
                          {dish.isBestseller && (
                            <span className={`text-[9px] tracking-widest uppercase font-sans px-2 py-0.5 font-bold rounded-xs ${
                              isSelected ? 'bg-[#C5A059] text-[#1B3022]' : 'bg-[#1B3022] text-white'
                            }`}>
                              Bestseller
                            </span>
                          )}
                          {dish.isChefSpecial && (
                            <span className={`text-[9px] tracking-widest uppercase font-sans px-2 py-0.5 font-bold rounded-xs ${
                              isSelected ? 'bg-[#C5A059] text-[#1B3022]' : 'bg-[#C5A059] text-white'
                            }`}>
                              Chef's Special
                            </span>
                          )}
                        </div>
                        <p className={`text-xs sm:text-sm font-light leading-relaxed line-clamp-2 ${
                          isSelected ? 'text-[#ECE8DA]' : 'text-[#1B3022]/70'
                        }`}>
                          {dish.description}
                        </p>
                        {dish.pairingNote && (
                          <div className={`text-[11px] italic pt-1 ${isSelected ? 'text-[#C5A059]' : 'text-[#C5A059]'}`}>
                            ✦ {dish.pairingNote}
                          </div>
                        )}
                      </div>

                      <div className="text-right whitespace-nowrap">
                        <span className={`font-serif text-xl sm:text-2xl font-bold ${
                          isSelected ? 'text-[#C5A059]' : 'text-[#1B3022]'
                        }`}>
                          ₹{dish.price}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* View All Dishes CTA */}
            <div className="pt-2">
              <button
                id="signature-view-all-btn"
                onClick={onViewAllDishes}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1B3022] hover:bg-[#C5A059] text-white hover:text-[#1B3022] font-sans font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-lg rounded-sm group"
              >
                <span>View Full Bistro Menu</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover:text-[#1B3022] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
