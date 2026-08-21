import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStory } from './components/BrandStory';
import { ExperienceSection } from './components/ExperienceSection';
import { SignatureDishes } from './components/SignatureDishes';
import { MenuSection } from './components/MenuSection';
import { VideoExperience } from './components/VideoExperience';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileQuickBar } from './components/MobileQuickBar';
import { OwnerGuideModal } from './components/OwnerGuideModal';

export default function App() {
  const [isOwnerGuideOpen, setIsOwnerGuideOpen] = useState(false);

  const scrollToReservation = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1B3022] selection:bg-[#C5A059]/30 selection:text-[#1B3022] font-sans antialiased">
      {/* Top Navbar */}
      <Navbar
        onOpenReservation={scrollToReservation}
        onOpenOwnerGuide={() => setIsOwnerGuideOpen(true)}
      />

      <main id="main-content">
        {/* Full-Screen Cinematic Hero */}
        <Hero onOpenReservation={scrollToReservation} />

        {/* Brand Story ("A table made for lingering.") */}
        <BrandStory />

        {/* Experience Section ("Made for every kind of day.") */}
        <ExperienceSection onOpenReservation={scrollToReservation} />

        {/* Signature Dishes Split-Screen ("Comfort, with a little character.") */}
        <SignatureDishes onViewAllDishes={scrollToMenu} />

        {/* Interactive Menu Section */}
        <MenuSection />

        {/* Cinematic Video Experience ("Stay for one more cup.") */}
        <VideoExperience onOpenReservation={scrollToReservation} />

        {/* Asymmetrical Editorial Gallery with Lightbox */}
        <GallerySection />

        {/* Customer Reviews Carousel */}
        <ReviewsSection />

        {/* Reservation Section with WhatsApp Integration */}
        <ReservationSection />

        {/* Contact & Location Section with Google Maps */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenOwnerGuide={() => setIsOwnerGuideOpen(true)}
        onOpenReservation={scrollToReservation}
      />

      {/* Floating Action Bar for Mobile Users */}
      <MobileQuickBar onOpenReservation={scrollToReservation} />

      {/* Developer & Owner Guide Modal */}
      <OwnerGuideModal
        isOpen={isOwnerGuideOpen}
        onClose={() => setIsOwnerGuideOpen(false)}
      />
    </div>
  );
}
