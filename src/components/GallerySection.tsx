import React, { useState, useEffect, useRef } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Play, Film, Volume2, VolumeX } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isLightboxMuted, setIsLightboxMuted] = useState(false);
  const lightboxVideoRef = useRef<HTMLVideoElement | null>(null);

  const categories = [
    { id: 'all', label: 'All Media' },
    { id: 'videos', label: 'Video Reels ✦' },
    { id: 'interior', label: 'Interior & Space' },
    { id: 'coffee', label: 'Specialty Coffee' },
    { id: 'food', label: 'Artisanal Plates' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'evening', label: 'Evening Vibe' },
  ];

  const filteredGallery = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % filteredGallery.length : null));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + filteredGallery.length) % filteredGallery.length : null));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#FDFCF8] text-[#1B3022] relative border-b border-[#1B3022]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]" />
              <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
                Visual & Video Journal · Pune
              </span>
            </div>
            <h2
              id="gallery-headline"
              className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B3022]"
            >
              Scenes & Stories from Bay Leaf.
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-[#1B3022]/80 font-light max-w-md leading-relaxed">
            A glimpse into our sunlit corners, coffee rituals, artisan video reels, and peaceful evening gatherings in Baner.
          </p>
        </div>

        {/* Gallery Filter Tabs */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap mb-10 pb-4 border-b border-[#1B3022]/10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`gallery-filter-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-sans tracking-wider uppercase transition-all rounded-sm flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#1B3022] text-[#FDFCF8] font-bold shadow-sm'
                  : 'bg-transparent text-[#1B3022]/70 hover:text-[#1B3022] hover:bg-[#F6F4EB]'
              }`}
            >
              {cat.id === 'videos' && <Film className="w-3 h-3 text-[#C5A059]" />}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Asymmetrical Editorial Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {filteredGallery.map((item, index) => {
            const isVideo = item.mediaType === 'video';

            // Determine custom column spans to create an asymmetrical editorial collage
            let colSpan = 'md:col-span-6 lg:col-span-4';
            let rowHeight = 'h-72 sm:h-80';

            if (item.aspect === 'wide') {
              colSpan = 'md:col-span-12 lg:col-span-8';
              rowHeight = 'h-72 sm:h-96';
            } else if (item.aspect === 'tall') {
              colSpan = 'md:col-span-6 lg:col-span-4';
              rowHeight = 'h-80 sm:h-[420px]';
            } else if (item.aspect === 'portrait') {
              colSpan = 'md:col-span-6 lg:col-span-4';
              rowHeight = 'h-72 sm:h-96';
            } else if (item.aspect === 'landscape') {
              colSpan = 'md:col-span-6 lg:col-span-6';
              rowHeight = 'h-72 sm:h-80';
            }

            return (
              <div
                key={item.id}
                id={`gallery-item-${item.id}`}
                onClick={() => setLightboxIndex(index)}
                className={`group relative ${colSpan} ${rowHeight} overflow-hidden bg-[#132419] cursor-pointer border border-[#1B3022]/15 shadow-md rounded-sm`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                />

                {/* Video Play Indicator Overlay */}
                {isVideo && (
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 bg-black/70 backdrop-blur-md border border-[#C5A059]/40 text-[#C5A059] text-[10px] font-sans font-bold uppercase tracking-wider rounded-sm shadow-lg">
                    <Play className="w-3 h-3 fill-[#C5A059]" />
                    <span>Watch Reel · {item.duration || '0:20'}</span>
                  </div>
                )}
                
                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <span className="p-2 rounded-full bg-white/10 backdrop-blur-md text-[#FDFCF8]">
                      {isVideo ? (
                        <Play className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
                      ) : (
                        <Maximize2 className="w-4 h-4 text-[#C5A059]" />
                      )}
                    </span>
                  </div>

                  <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] tracking-widest uppercase font-sans text-[#C5A059] font-bold">
                      {isVideo ? 'Short Video Story' : item.category}
                    </span>
                    <h4 className="font-serif text-xl sm:text-2xl text-[#FDFCF8] font-bold">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#ECE8DA] font-light line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Full-Screen Lightbox Modal for Photo & Video */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div
          id="gallery-lightbox-modal"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            id="lightbox-close-btn"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Controls */}
          <button
            id="lightbox-prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            aria-label="Previous Media"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            id="lightbox-next-btn"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-colors"
            aria-label="Next Media"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Media & Caption Container */}
          <div
            className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full border border-[#C5A059]/40 overflow-hidden shadow-2xl bg-black max-h-[75vh] rounded-sm flex items-center justify-center">
              {filteredGallery[lightboxIndex].mediaType === 'video' && filteredGallery[lightboxIndex].videoUrl ? (
                <div className="w-full aspect-video max-h-[75vh]">
                  <video
                    ref={lightboxVideoRef}
                    key={filteredGallery[lightboxIndex].videoUrl}
                    src={filteredGallery[lightboxIndex].videoUrl}
                    poster={filteredGallery[lightboxIndex].image}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>
              ) : (
                <img
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}
            </div>

            {/* Caption & Counter */}
            <div className="mt-4 text-center max-w-xl text-[#FDFCF8] space-y-1">
              <div className="flex items-center justify-center gap-2 text-xs font-sans text-[#C5A059] tracking-widest uppercase font-bold">
                <span>
                  {filteredGallery[lightboxIndex].mediaType === 'video'
                    ? `✦ Video Reel · ${filteredGallery[lightboxIndex].duration || '0:20'}`
                    : filteredGallery[lightboxIndex].category}
                </span>
                <span>•</span>
                <span>{lightboxIndex + 1} of {filteredGallery.length}</span>
              </div>
              <h3 className="font-serif text-2xl text-[#FDFCF8] font-bold">
                {filteredGallery[lightboxIndex].title}
              </h3>
              <p className="text-xs text-[#ECE8DA] font-light">
                {filteredGallery[lightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
