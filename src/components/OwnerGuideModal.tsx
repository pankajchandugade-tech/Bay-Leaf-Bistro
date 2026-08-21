import React from 'react';
import { X, Code2, FileText, Image, DollarSign, MessageSquare, MapPin, Globe, Calendar, Laptop } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface OwnerGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OwnerGuideModal: React.FC<OwnerGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const sections = [
    {
      title: '🚀 How to Launch on a Chromebook (100% Free & Fast)',
      file: 'Cloud Run / Vercel / Netlify',
      icon: Laptop,
      instructions:
        'Because you are on a Chromebook, you do NOT need to install heavy developer software. In Google AI Studio Build, click "Share" or "Deploy to Cloud Run" in the top right menu to get a live public website link immediately. Alternatively, connect to GitHub and deploy in 1-click to Vercel or Netlify for free with custom domain support.',
    },
    {
      title: '📅 Google Calendar Booking Flow',
      file: 'src/components/ReservationSection.tsx',
      icon: Calendar,
      instructions:
        'When a guest books a table, the system formats their exact name, date, time slot (e.g. 01:00 PM), and Baner location into a pre-filled Google Calendar event and WhatsApp message. Guests can click "Add to Google Calendar" to add reminders directly to their Google or mobile calendar.',
    },
    {
      title: '1. Update Menu Items & Prices',
      file: 'src/data/restaurantData.ts',
      icon: DollarSign,
      instructions:
        'Open `MENU_ITEMS` array in `restaurantData.ts`. Each item has `name`, `price`, `description`, `category` (COFFEE, BREAKFAST, MAINS, DESSERTS), and `isVeg` (true/false). Change the price number (e.g. `price: 325`) and it updates everywhere automatically.',
    },
    {
      title: '2. Change Phone, WhatsApp & Email',
      file: 'src/data/restaurantData.ts',
      icon: MessageSquare,
      instructions:
        'Find `RESTAURANT_INFO` at the top of `restaurantData.ts`. Update `phone`, `whatsapp`, `email`, or `hours`. The reservation WhatsApp routing and click-to-call buttons will automatically adopt the new numbers.',
    },
    {
      title: '3. Update Photos, Gallery & Video Reels',
      file: 'src/data/restaurantData.ts',
      icon: Image,
      instructions:
        'Replace image and video URLs in `GALLERY_ITEMS`, `BISTRO_VIDEOS`, and `SIGNATURE_DISHES`. You can paste direct video MP4 URLs or CDN links and poster images.',
    },
    {
      title: '4. Update Location & Google Maps Link',
      file: 'src/data/restaurantData.ts & index.html',
      icon: MapPin,
      instructions:
        'Update `mapsLink` in `restaurantData.ts`. For SEO schema, update the JSON-LD snippet in `index.html`.',
    },
  ];

  return (
    <div
      id="owner-guide-modal-overlay"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        id="owner-guide-modal-content"
        className="bg-[#1B3022] text-[#FDFCF8] border border-[#C5A059]/50 max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6 rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#C5A059]/30">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#C5A059]/20 rounded border border-[#C5A059]/40 text-[#C5A059]">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#FDFCF8] font-bold">
                Café Owner & Chromebook Launch Guide
              </h3>
              <p className="text-xs text-[#C5A059] font-medium">
                Step-by-step instructions for launching on Chromebook & Google Calendar integration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#ECE8DA] hover:text-[#C5A059] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Introduction */}
        <div className="p-4 bg-[#132419] border border-[#C5A059]/20 text-xs text-[#ECE8DA] space-y-1 rounded-sm">
          <p>
            This website is architected with a <strong>single central data file</strong>:
            <code className="text-[#C5A059] mx-1 bg-black/40 px-1 py-0.5 rounded">src/data/restaurantData.ts</code>.
            You do NOT need complex backend databases or build scripts to modify prices, photos, or text.
          </p>
        </div>

        {/* Section Cards */}
        <div className="space-y-4">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            return (
              <div
                key={i}
                className="p-4 bg-[#132419] border border-[#C5A059]/20 space-y-2 rounded-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-serif font-bold text-[#FDFCF8]">
                    <Icon className="w-4 h-4 text-[#C5A059]" />
                    <span>{sec.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-[#C5A059] bg-black/30 px-2 py-0.5 border border-[#C5A059]/20 rounded-sm">
                    {sec.file}
                  </span>
                </div>
                <p className="text-xs text-[#ECE8DA] font-light leading-relaxed">
                  {sec.instructions}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#C5A059]/20 flex items-center justify-between">
          <div className="text-[11px] text-[#ECE8DA]/60">
            Current WhatsApp Target: <strong>+91 {RESTAURANT_INFO.whatsapp}</strong>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-[#C5A059] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D6B575] transition-colors rounded-sm"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
