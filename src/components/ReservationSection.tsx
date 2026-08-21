import React, { useState } from 'react';
import { RESTAURANT_INFO, TIME_SLOTS } from '../data/restaurantData';
import { ReservationFormData } from '../types';
import { Calendar, Clock, Users, MessageSquare, Sparkles, CheckCircle2, Phone, HelpCircle, CalendarPlus, Check, Download } from 'lucide-react';

interface ReservationSectionProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ isOpenModal, onCloseModal }) => {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '01:00 PM',
    guests: '2 Guests',
    seating: 'Indoor Dining Lounge',
    specialRequest: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calendarAdded, setCalendarAdded] = useState(false);

  const guestOptions = [
    '1 Guest (Solo Table)',
    '2 Guests (Date / Catch-up)',
    '3 Guests',
    '4 Guests (Family / Group)',
    '5 to 6 Guests',
    '7 to 10 Guests (Large Table)',
    '10+ Guests (Private Area Inquiry)'
  ];

  const seatingOptions = [
    'Indoor Dining Lounge (Air-conditioned, Warm Ambience)',
    'Sunlit Courtyard Patio (Natural Light & Foliage)',
    'Window Corner Booth (Quiet & Cozy)',
    'Barista Counter (Specialty Coffee Experience)'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format WhatsApp message
    const formattedMessage = encodeURIComponent(
      `*BAY LEAF BISTRO — TABLE RESERVATION REQUEST* 🌿\n\n` +
      `👤 *Guest Name:* ${formData.name}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `📅 *Date:* ${formData.date}\n` +
      `⏰ *Time Slot:* ${formData.time}\n` +
      `👥 *Number of Guests:* ${formData.guests}\n` +
      `🪑 *Seating Preference:* ${formData.seating}\n` +
      (formData.specialRequest ? `📝 *Special Request / Notes:* ${formData.specialRequest}\n\n` : `\n`) +
      `_Sent via Bay Leaf Bistro Online Portal (Baner, Pune)_`
    );

    const whatsappUrl = `https://wa.me/919689243051?text=${formattedMessage}`;

    setIsSubmitting(false);
    setSubmitted(true);
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      // Ignore if browser iframe blocks popups
    }
  };

  /**
   * Generates exact start/end ISO strings for Google Calendar
   * Converts e.g. "01:00 PM" and "2026-08-22" to Google Calendar dates format YYYYMMDDTHHMMSS
   */
  const createGoogleCalendarLink = () => {
    try {
      // Parse time string e.g. "01:00 PM"
      const [timePart, meridiem] = formData.time.split(' ');
      const [hourStr, minuteStr] = timePart.split(':');
      let hour = parseInt(hourStr, 10);
      const minute = parseInt(minuteStr, 10) || 0;

      if (meridiem === 'PM' && hour < 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;

      // Clean date e.g. "2026-08-22" -> "20260822"
      const cleanDate = formData.date.replace(/-/g, '');
      const pad = (num: number) => num.toString().padStart(2, '0');

      const startHour = pad(hour);
      const startMin = pad(minute);

      // Duration: 1.5 hours
      let endHourNum = hour + 1;
      let endMinNum = minute + 30;
      if (endMinNum >= 60) {
        endHourNum += 1;
        endMinNum -= 60;
      }
      const endHour = pad(endHourNum % 24);
      const endMin = pad(endMinNum);

      const datesParam = `${cleanDate}T${startHour}${startMin}00/${cleanDate}T${endHour}${endMin}00`;

      const title = encodeURIComponent(`🍽️ Dining at Bay Leaf Bistro · ${formData.guests}`);
      const details = encodeURIComponent(
        `Reservation at Bay Leaf Bistro, Baner, Pune\n\n` +
        `• Guest Name: ${formData.name}\n` +
        `• Party Size: ${formData.guests}\n` +
        `• Seating: ${formData.seating}\n` +
        (formData.specialRequest ? `• Special Requests: ${formData.specialRequest}\n` : '') +
        `• Bistro Desk / WhatsApp: +91 9689243051\n` +
        `• Maps: https://maps.app.goo.gl/XxdBzuH4jdTBGK2p6\n` +
        `• Address: Main Baner Road, Baner, Pune - 411045`
      );
      const location = encodeURIComponent('Bay Leaf Bistro, Baner, Pune - 411045, Maharashtra, India');

      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${datesParam}&details=${details}&location=${location}&ctz=Asia/Kolkata`;
    } catch {
      const fallbackTitle = encodeURIComponent(`Dining at Bay Leaf Bistro (${formData.name})`);
      const fallbackDetails = encodeURIComponent(`Reservation for ${formData.guests} on ${formData.date} at ${formData.time}.\nPhone: +91 9689243051\nBaner, Pune.`);
      const fallbackLocation = encodeURIComponent('Bay Leaf Bistro, Baner, Pune');
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${fallbackTitle}&details=${fallbackDetails}&location=${fallbackLocation}`;
    }
  };

  /**
   * Generates standard .ics calendar file for Apple Calendar / Outlook / Mobile
   */
  const downloadIcsFile = () => {
    try {
      const cleanDate = formData.date.replace(/-/g, '');
      const [timePart, meridiem] = formData.time.split(' ');
      const [hourStr, minuteStr] = timePart.split(':');
      let hour = parseInt(hourStr, 10);
      const minute = parseInt(minuteStr, 10) || 0;
      if (meridiem === 'PM' && hour < 12) hour += 12;
      if (meridiem === 'AM' && hour === 12) hour = 0;
      const pad = (num: number) => num.toString().padStart(2, '0');

      const start = `${cleanDate}T${pad(hour)}${pad(minute)}00`;
      const end = `${cleanDate}T${pad((hour + 1) % 24)}${pad((minute + 30) % 60)}00`;

      const icsContent = 
        `BEGIN:VCALENDAR\r\n` +
        `VERSION:2.0\r\n` +
        `PRODID:-//Bay Leaf Bistro Baner//Reservation//EN\r\n` +
        `BEGIN:VEVENT\r\n` +
        `UID:bayleaf-${Date.now()}@bayleafbistro.com\r\n` +
        `DTSTAMP:${cleanDate}T000000Z\r\n` +
        `DTSTART:${start}\r\n` +
        `DTEND:${end}\r\n` +
        `SUMMARY:Dining at Bay Leaf Bistro (${formData.guests})\r\n` +
        `DESCRIPTION:Table reserved for ${formData.name} (${formData.guests}). Phone: +91 9689243051. Baner, Pune.\\nhttps://maps.app.goo.gl/XxdBzuH4jdTBGK2p6\r\n` +
        `LOCATION:Bay Leaf Bistro, Main Baner Road, Baner, Pune - 411045, Maharashtra, India\r\n` +
        `STATUS:CONFIRMED\r\n` +
        `END:VEVENT\r\n` +
        `END:VCALENDAR\r\n`;

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.setAttribute('download', `bay-leaf-bistro-reservation-${formData.date}.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      // no-op
    }
  };

  return (
    <section id="reserve" className="py-24 sm:py-32 bg-[#FDFCF8] text-[#1B3022] relative border-b border-[#1B3022]/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Main Grid: Card & Information */}
        <div className="bg-[#1B3022] text-[#FDFCF8] border border-[#C5A059]/30 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 rounded-sm">
          
          {/* Left Column: Context & Hospitality Information */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#C5A059]/20 bg-[#132419] relative">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#C5A059]">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs uppercase tracking-widest font-sans font-bold">
                  Reservations & Inquiries
                </span>
              </div>

              <h2
                id="reservation-heading"
                className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FDFCF8] leading-tight"
              >
                Reserve your table at <span className="italic text-[#C5A059]">Bay Leaf.</span>
              </h2>

              <p className="font-sans text-xs sm:text-sm text-[#ECE8DA] font-light leading-relaxed">
                Whether it is a peaceful morning breakfast, business lunch, or an evening celebration, reserving in advance ensures your preferred table is prepared with care.
              </p>

              <div className="space-y-4 pt-4 text-xs text-[#ECE8DA]">
                <div className="p-3.5 bg-[#1B3022] border border-[#C5A059]/20 space-y-1 rounded-sm">
                  <div className="font-bold text-[#FDFCF8] uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>WhatsApp + Google Calendar Sync</span>
                  </div>
                  <p className="text-[11px] text-[#ECE8DA]/70">
                    Submit to send details straight to our reception desk via WhatsApp and add the event automatically with reminder alarms to your Google Calendar!
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C5A059]" />
                  <span>Direct Desk: <strong>+91 9689243051</strong></span>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>Hours: <strong>8:00 AM – 10:00 PM Daily</strong></span>
                </div>
              </div>
            </div>

            {/* Note on Private Events */}
            <div className="pt-8 border-t border-[#C5A059]/20 mt-8">
              <p className="text-[11px] text-[#C5A059] italic font-medium">
                ✦ For private gatherings of 12+ guests or birthdays, custom dessert platters and set menus are available upon request.
              </p>
            </div>
          </div>

          {/* Right Column: Reservation Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-[#1B3022]">
            {submitted ? (
              <div className="text-center py-8 space-y-6 animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center mx-auto text-[#C5A059]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FDFCF8] font-bold">
                    Reservation Requested!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#ECE8DA] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Your reservation request for <strong>{formData.guests}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong> has been routed to WhatsApp.
                  </p>
                </div>

                {/* WhatsApp Direct Link Backup */}
                <div className="space-y-3 max-w-md mx-auto">
                  <a
                    id="reservation-open-whatsapp-btn"
                    href={`https://wa.me/919689243051?text=${encodeURIComponent(
                      `*BAY LEAF BISTRO — TABLE RESERVATION REQUEST* 🌿\n\n` +
                      `👤 *Guest Name:* ${formData.name}\n` +
                      `📞 *Phone:* ${formData.phone}\n` +
                      `📅 *Date:* ${formData.date}\n` +
                      `⏰ *Time Slot:* ${formData.time}\n` +
                      `👥 *Number of Guests:* ${formData.guests}\n` +
                      `🪑 *Seating Preference:* ${formData.seating}\n` +
                      (formData.specialRequest ? `📝 *Special Request / Notes:* ${formData.specialRequest}\n\n` : `\n`) +
                      `_Sent via Bay Leaf Bistro Online Portal (Baner, Pune)_`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-sans font-bold tracking-widest uppercase text-center rounded-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageSquare className="w-4 h-4 text-white" />
                    <span>Open WhatsApp Chat (+91 9689243051)</span>
                  </a>
                </div>

                {/* Instant Google Calendar Box */}
                <div className="p-4 bg-[#132419] border border-[#C5A059]/40 rounded-sm max-w-md mx-auto space-y-3 text-left">
                  <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#C5A059] font-bold">
                    <CalendarPlus className="w-4 h-4" />
                    <span>Sync With Your Calendar</span>
                  </div>
                  <p className="text-xs text-[#ECE8DA]/80 font-light leading-relaxed">
                    Click below to add this dining reservation with exact time (<strong>{formData.time}</strong>), date (<strong>{formData.date}</strong>), and Google Maps directions to your personal calendar:
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <a
                      id="reservation-add-calendar-btn"
                      href={createGoogleCalendarLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCalendarAdded(true)}
                      className="flex-1 py-3 px-4 bg-[#C5A059] hover:bg-[#D6B575] text-white text-xs font-sans font-bold tracking-widest uppercase text-center rounded-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                    >
                      <CalendarPlus className="w-4 h-4" />
                      <span>{calendarAdded ? 'Opened in Google Calendar ✓' : 'Add to Google Calendar'}</span>
                    </a>

                    <button
                      onClick={downloadIcsFile}
                      title="Download .ics file for Outlook or Apple Calendar"
                      className="py-3 px-4 bg-white/10 hover:bg-white/20 text-white text-xs font-sans font-bold tracking-widest uppercase rounded-sm border border-white/20 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>.ICS</span>
                    </button>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setCalendarAdded(false);
                      setFormData({
                        name: '',
                        phone: '',
                        date: new Date().toISOString().split('T')[0],
                        time: '01:00 PM',
                        guests: '2 Guests',
                        seating: 'Indoor Dining Lounge',
                        specialRequest: '',
                      });
                    }}
                    className="text-xs font-sans font-bold tracking-widest uppercase text-[#C5A059] hover:text-[#D6B575] underline underline-offset-4 transition-colors"
                  >
                    ← Make Another Booking
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Guest Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="reserve-name" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Full Name *
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      required
                      placeholder="e.g. Aditi Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] placeholder-[#ECE8DA]/40 focus:outline-none focus:border-[#C5A059] rounded-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reserve-phone" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="reserve-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] placeholder-[#ECE8DA]/40 focus:outline-none focus:border-[#C5A059] rounded-sm"
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="reserve-date" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Reservation Date *
                    </label>
                    <div className="relative">
                      <input
                        id="reserve-date"
                        type="date"
                        required
                        value={formData.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#C5A059] rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reserve-time" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Preferred Time Slot *
                    </label>
                    <select
                      id="reserve-time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#C5A059] rounded-sm"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot.time} value={slot.time} className="bg-[#132419] text-[#FDFCF8]">
                          {slot.time} — {slot.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests & Seating Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="reserve-guests" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Party Size *
                    </label>
                    <select
                      id="reserve-guests"
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#C5A059] rounded-sm"
                    >
                      {guestOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#132419] text-[#FDFCF8]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="reserve-seating" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                      Seating Ambience
                    </label>
                    <select
                      id="reserve-seating"
                      value={formData.seating}
                      onChange={(e) => setFormData({ ...formData, seating: e.target.value })}
                      className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] focus:outline-none focus:border-[#C5A059] rounded-sm"
                    >
                      {seatingOptions.map((seat) => (
                        <option key={seat} value={seat} className="bg-[#132419] text-[#FDFCF8]">
                          {seat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-1.5">
                  <label htmlFor="reserve-requests" className="text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold block">
                    Special Occasion or Dietary Notes (Optional)
                  </label>
                  <input
                    id="reserve-requests"
                    type="text"
                    placeholder="e.g. Birthday celebration, vegan options, high chair needed"
                    value={formData.specialRequest}
                    onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                    className="w-full px-4 py-3 bg-[#132419] border border-[#C5A059]/30 text-sm text-[#FDFCF8] placeholder-[#ECE8DA]/40 focus:outline-none focus:border-[#C5A059] rounded-sm"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2 space-y-2">
                  <button
                    id="reserve-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#C5A059] hover:bg-[#D6B575] text-white text-xs sm:text-sm font-sans font-bold tracking-widest uppercase transition-all duration-300 transform hover:-translate-y-0.5 rounded-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 text-white" />
                        <span>Confirm via WhatsApp & Google Calendar</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-[#ECE8DA]/60">
                    <span>⚡ Instant WhatsApp routing to Bistro reception</span>
                    <span>📅 Automatically formats Google Calendar event</span>
                  </div>
                </div>

              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
