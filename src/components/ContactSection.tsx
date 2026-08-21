import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { MapPin, Phone, MessageSquare, Mail, Clock, Navigation, ExternalLink, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F6F4EB] text-[#1B3022] relative border-t border-[#1B3022]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#C5A059]" />
            <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
              Find Our Sanctuary
            </span>
            <span className="h-px w-8 bg-[#C5A059]" />
          </div>

          <h2
            id="contact-headline"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B3022]"
          >
            Visit Bay Leaf Bistro
          </h2>
          
          <p className="font-sans text-sm sm:text-base text-[#1B3022]/80 font-light leading-relaxed">
            Conveniently situated in Baner, Pune with dedicated parking, serene indoor & patio seating.
          </p>
        </div>

        {/* Contact Cards & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="p-6 sm:p-7 bg-[#FDFCF8] border border-[#1B3022]/15 shadow-sm space-y-3 rounded-sm">
              <div className="flex items-center gap-3 text-[#1B3022]">
                <div className="w-9 h-9 rounded-full bg-[#1B3022] text-[#C5A059] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#1B3022]">
                    {RESTAURANT_INFO.name}
                  </h3>
                  <span className="text-xs text-[#C5A059] uppercase tracking-wider font-sans font-bold">
                    Baner, Pune - 05, Maharashtra, India
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#1B3022]/80 font-light leading-relaxed">
                Main Baner Road, Baner, Pune - 411045, Maharashtra, India.
              </p>
              
              <div className="pt-2">
                <a
                  id="contact-get-directions-btn"
                  href={RESTAURANT_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B3022] text-[#FDFCF8] text-xs uppercase tracking-widest font-bold hover:bg-[#254230] transition-colors rounded-sm shadow-sm"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[#C5A059]" />
                </a>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="p-6 bg-[#FDFCF8] border border-[#1B3022]/15 shadow-sm space-y-2 rounded-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#1B3022]/10 text-[#1B3022] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1B3022]">
                    Operating Hours
                  </h4>
                  <p className="text-xs text-[#1B3022]/70">Breakfast, Lunch, High Tea & Dinner</p>
                </div>
              </div>
              <div className="pt-2 flex items-center justify-between border-t border-[#1B3022]/10 text-xs sm:text-sm">
                <span className="font-bold text-[#1B3022]">Monday – Sunday (All Days)</span>
                <span className="text-[#C5A059] font-bold">8:00 AM – 10:00 PM</span>
              </div>
            </div>

            {/* Quick Action Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Call */}
              <a
                id="contact-call-link"
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="p-4 bg-[#FDFCF8] border border-[#1B3022]/15 hover:border-[#C5A059] transition-all flex items-center gap-3 group rounded-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1B3022] text-[#C5A059] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] tracking-wider uppercase text-[#C5A059] font-bold">Direct Call</span>
                  <span className="font-serif text-sm font-bold text-[#1B3022] truncate block">
                    {RESTAURANT_INFO.phoneFormatted}
                  </span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                id="contact-whatsapp-link"
                href={RESTAURANT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#FDFCF8] border border-[#25D366]/40 hover:border-[#25D366] transition-all flex items-center gap-3 group rounded-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] tracking-wider uppercase text-[#25D366] font-bold">WhatsApp Chat</span>
                  <span className="font-serif text-sm font-bold text-[#1B3022] truncate block">
                    +91 9689243051
                  </span>
                </div>
              </a>

              {/* Email */}
              <a
                id="contact-email-link"
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="sm:col-span-2 p-4 bg-[#FDFCF8] border border-[#1B3022]/15 hover:border-[#C5A059] transition-all flex items-center gap-3 group rounded-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-full bg-[#1B3022] text-[#C5A059] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] tracking-wider uppercase text-[#C5A059] font-bold">Inquiries & Feedback</span>
                  <span className="font-sans text-xs sm:text-sm font-semibold text-[#1B3022] truncate block">
                    {RESTAURANT_INFO.email}
                  </span>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive Display & Visual */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative bg-[#132419] p-2 sm:p-3 border border-[#C5A059]/40 shadow-xl overflow-hidden rounded-sm">
              {/* Google Maps Embed iframe with Baner Pune Location coordinates */}
              <div className="w-full h-[400px] sm:h-[460px] bg-[#ECE8DA] relative rounded-sm overflow-hidden">
                <iframe
                  title="Bay Leaf Bistro Baner Pune Location Map"
                  src="https://maps.google.com/maps?q=18.5590,73.7868&hl=en&z=15&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full grayscale-[25%] contrast-105"
                />

                {/* Floating Map Pin Badge */}
                <div className="absolute top-4 left-4 bg-[#1B3022]/95 text-[#FDFCF8] p-3 border border-[#C5A059]/50 backdrop-blur-md shadow-xl max-w-xs rounded-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="font-serif text-sm font-bold text-[#FDFCF8]">
                      Bay Leaf Bistro
                    </span>
                  </div>
                  <p className="text-[11px] text-[#ECE8DA] mt-0.5">
                    Baner, Pune - 411045
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Link Banner */}
            <div className="flex items-center justify-between p-3 bg-[#FDFCF8] border border-[#1B3022]/15 text-xs text-[#1B3022]/70 rounded-sm">
              <span>Official Google Place URL:</span>
              <a
                href={RESTAURANT_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1B3022] hover:text-[#C5A059] inline-flex items-center gap-1"
              >
                <span>maps.app.goo.gl/XxdBzuH4jdTBGK2p6</span>
                <ExternalLink className="w-3 h-3 text-[#C5A059]" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
