import React from 'react';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface MobileQuickBarProps {
  onOpenReservation: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenReservation }) => {
  return (
    <div
      id="mobile-quick-action-bar"
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#132419]/95 backdrop-blur-lg border-t border-[#C5A059]/30 px-3 py-2.5 shadow-2xl flex items-center justify-between gap-2"
    >
      {/* Call Button */}
      <a
        id="quickbar-call"
        href={`tel:${RESTAURANT_INFO.phone}`}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#1B3022] border border-[#C5A059]/30 text-[#FDFCF8] text-[11px] font-sans font-bold uppercase tracking-wider active:scale-95 transition-transform rounded-sm"
      >
        <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
        <span>Call</span>
      </a>

      {/* WhatsApp Button */}
      <a
        id="quickbar-whatsapp"
        href={RESTAURANT_INFO.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-[11px] font-sans font-bold uppercase tracking-wider active:scale-95 transition-transform rounded-sm"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </a>

      {/* Reserve Button */}
      <button
        id="quickbar-reserve"
        onClick={onOpenReservation}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[#C5A059] text-white text-[11px] font-sans font-bold uppercase tracking-wider active:scale-95 transition-transform shadow-md rounded-sm"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Reserve</span>
      </button>
    </div>
  );
};
