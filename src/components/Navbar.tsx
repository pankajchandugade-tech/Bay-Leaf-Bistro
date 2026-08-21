import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Clock, MapPin, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenOwnerGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation, onOpenOwnerGuide }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Experience', href: '#experience' },
    { label: 'Signatures', href: '#signatures' },
    { label: 'Videos', href: '#experience-video' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'luxury-glass-dark py-3.5 shadow-2xl shadow-black/20 border-b border-[#C5A059]/20'
            : 'bg-gradient-to-b from-[#132419]/90 via-[#1B3022]/50 to-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            id="nav-logo-link"
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#C5A059] rounded-sm"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#C5A059]/80 flex items-center justify-center bg-[#1B3022] text-[#C5A059] group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-[#C5A059]"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-[0.2em] text-[#FDFCF8] uppercase group-hover:text-[#EAD8B1] transition-colors leading-tight">
                Bay Leaf Bistro
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#C5A059] font-sans font-semibold uppercase">
                Baner, Pune · Est. 2024
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav-menu" className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                id={`nav-link-${link.label.toLowerCase()}`}
                href={link.href}
                className="text-[11px] tracking-[0.2em] uppercase font-sans font-semibold text-[#FDFCF8]/90 hover:text-[#C5A059] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3.5">
            <a
              id="nav-quick-whatsapp-btn"
              href={RESTAURANT_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-[#C5A059]/40 text-[#FDFCF8] hover:text-[#C5A059] hover:border-[#C5A059] transition-colors bg-white/5"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <button
              id="nav-reserve-btn"
              onClick={onOpenReservation}
              className="px-6 py-2.5 rounded-full border border-[#C5A059] bg-[#1B3022] hover:bg-[#C5A059] text-white hover:text-[#1B3022] text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 transform active:scale-95 flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reserve</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="nav-mobile-reserve-icon"
              onClick={onOpenReservation}
              className="sm:hidden px-3.5 py-1.5 rounded-full border border-[#C5A059] bg-[#1B3022] text-[#C5A059] text-[10px] tracking-widest uppercase font-bold"
            >
              Reserve
            </button>
            <button
              id="nav-hamburger-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#FDFCF8] hover:text-[#C5A059] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      <div
        id="mobile-drawer-overlay"
        className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      >
        <div
          id="mobile-drawer-content"
          className={`fixed top-0 right-0 w-full max-w-sm h-full bg-[#1B3022] text-[#FDFCF8] border-l border-[#C5A059]/30 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-[#C5A059]/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border border-[#C5A059] flex items-center justify-center text-[#C5A059] bg-[#132419]">
                  <span className="font-serif text-sm font-bold">B</span>
                </div>
                <span className="font-serif text-lg tracking-[0.2em] uppercase font-bold text-[#FDFCF8]">
                  Bay Leaf Bistro
                </span>
              </div>
              <button
                id="mobile-drawer-close"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-[#FDFCF8] hover:text-[#C5A059]"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col space-y-4 pt-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  id={`mobile-nav-${link.label.toLowerCase()}`}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-[#FDFCF8] hover:text-[#C5A059] transition-colors py-1 flex items-center justify-between group"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#C5A059] opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* Drawer Footer Info & Actions */}
          <div className="space-y-5 pt-6 border-t border-[#C5A059]/20">
            <div className="text-xs text-[#ECE8DA] space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{RESTAURANT_INFO.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{RESTAURANT_INFO.locationName}, Maharashtra</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                id="mobile-drawer-call-btn"
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="flex items-center justify-center gap-2 py-3 border border-[#C5A059]/40 text-xs font-semibold tracking-wider uppercase text-[#FDFCF8] bg-white/5 hover:bg-white/10"
              >
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Call</span>
              </a>
              <a
                id="mobile-drawer-whatsapp-btn"
                href={RESTAURANT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 border border-[#25D366]/40 text-xs font-semibold tracking-wider uppercase text-[#25D366] bg-[#25D366]/10 hover:bg-[#25D366]/20"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            <button
              id="mobile-drawer-reserve-action"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 bg-[#C5A059] text-[#1B3022] font-bold text-xs tracking-[0.2em] uppercase hover:bg-[#EAD8B1] transition-colors"
            >
              Request a Reservation
            </button>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOwnerGuide();
              }}
              className="w-full text-center text-[10px] tracking-widest text-[#C5A059]/70 hover:text-[#C5A059] uppercase py-1"
            >
              Developer & Owner Quick Guide
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
