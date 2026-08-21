import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MapPin, Phone, Mail, MessageSquare, Clock, ArrowUp, Sparkles, Code2 } from 'lucide-react';

interface FooterProps {
  onOpenOwnerGuide: () => void;
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenOwnerGuide, onOpenReservation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#132419] text-[#FDFCF8] relative border-t border-[#C5A059]/30 overflow-hidden">
      
      {/* Decorative Gold Leaf Background Watermark */}
      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none transform translate-x-20 translate-y-20">
        <svg width="400" height="400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-12 relative z-10">
        
        {/* Top Tier: Logo & Tagline */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#C5A059]/20">
          
          {/* Brand Identity */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#C5A059] flex items-center justify-center bg-[#1B3022] text-[#C5A059]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-5 h-5"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-widest uppercase font-bold text-[#FDFCF8]">
                  {RESTAURANT_INFO.name}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-[#C5A059] font-sans font-bold">
                  Baner · Pune - 05
                </span>
              </div>
            </div>

            <p className="font-sans text-sm text-[#ECE8DA] font-light max-w-sm leading-relaxed">
              An elevated all-day dining sanctuary where artisanal coffee, sourdough traditions, and heartfelt hospitality meet in Baner, Pune.
            </p>

            <div className="font-serif italic text-lg text-[#C5A059]">
              "{RESTAURANT_INFO.footerTagline}"
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-sans font-bold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-[#ECE8DA]/80">
              <li>
                <a href="#story" className="hover:text-[#C5A059] transition-colors">Our Philosophy</a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#C5A059] transition-colors">Artisanal Menu</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#C5A059] transition-colors">The Atmosphere</a>
              </li>
              <li>
                <a href="#signatures" className="hover:text-[#C5A059] transition-colors">Signature Dishes</a>
              </li>
              <li>
                <a href="#experience-video" className="hover:text-[#C5A059] transition-colors">Bistro Video Reels</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A059] transition-colors">Photo & Video Journal</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C5A059] transition-colors">Guest Impressions</a>
              </li>
              <li>
                <a href="#reserve" onClick={onOpenReservation} className="text-[#C5A059] hover:text-[#D6B575] font-bold transition-colors">
                  Reserve a Table →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Summary */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-[#C5A059] font-sans font-bold">
              Baner Location & Hours
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#ECE8DA]/80 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Baner, Pune - 411045, Maharashtra, India</span>
              </div>
              
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Open Daily: 8:00 AM – 10:00 PM</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-[#C5A059]">
                  {RESTAURANT_INFO.phoneFormatted}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a href={RESTAURANT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366]">
                  WhatsApp: +91 9689243051
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#C5A059] truncate">
                  {RESTAURANT_INFO.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Tier: Copyright, Scroll to Top & Developer / Owner Guide */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#ECE8DA]/60">
          <div>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name}. All Rights Reserved. Baner, Pune.
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenOwnerGuide}
              className="inline-flex items-center gap-1.5 text-[#C5A059] hover:text-[#D6B575] transition-colors uppercase tracking-widest text-[10px] font-bold"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Owner & Developer Guide</span>
            </button>

            <button
              id="footer-scroll-top-btn"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#ECE8DA] hover:text-[#C5A059] transition-colors uppercase tracking-widest text-[10px] font-bold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#C5A059]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
