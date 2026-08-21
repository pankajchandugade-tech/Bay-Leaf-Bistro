import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Sparkles, Volume2, VolumeX, Maximize2, X, ChevronRight, Film } from 'lucide-react';
import { RESTAURANT_INFO, BISTRO_VIDEOS } from '../data/restaurantData';
import { BistroVideo } from '../types';

interface VideoExperienceProps {
  onOpenReservation: () => void;
}

export const VideoExperience: React.FC<VideoExperienceProps> = ({ onOpenReservation }) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isCinemaModalOpen, setIsCinemaModalOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cinemaVideoRef = useRef<HTMLVideoElement | null>(null);

  const currentVideo: BistroVideo = BISTRO_VIDEOS[activeVideoIndex] || BISTRO_VIDEOS[0];

  // Sync playback state
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Autoplay policy fallback
          setIsPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, activeVideoIndex]);

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const current = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(current);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSelectChapter = (index: number) => {
    setActiveVideoIndex(index);
    setProgress(0);
    setVideoError(false);
    setIsPlaying(true);
  };

  return (
    <section id="experience-video" className="relative py-24 sm:py-32 bg-[#132419] text-[#FDFCF8] overflow-hidden border-b border-[#1B3022]/20">
      
      {/* Decorative Golden Ambient Accent */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#1B3022]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#1B3022]/90 border border-[#C5A059]/40 text-[#C5A059] text-xs font-sans tracking-widest uppercase backdrop-blur-md rounded-sm">
            <Film className="w-3.5 h-3.5" />
            <span className="font-bold">Cinematic Bistro Reels · Baner</span>
          </div>

          <h2
            id="video-experience-headline"
            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FDFCF8] leading-tight"
          >
            "Stay for one <span className="italic text-[#C5A059]">more cup.</span>"
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#ECE8DA] font-light max-w-2xl mx-auto leading-relaxed">
            From the morning espresso hiss to slow-fermented sourdough slicing and golden twilight chatter—immerse yourself in the daily rhythms of Bay Leaf Bistro.
          </p>
        </div>

        {/* Cinematic Main Video Theater Container */}
        <div className="relative bg-[#0E1A12] border border-[#C5A059]/30 rounded-sm overflow-hidden shadow-2xl">
          
          {/* Main Video Screen with Aspect Ratio */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] max-h-[560px] bg-black overflow-hidden group">
            
            {/* Real HTML5 Video Player */}
            {!videoError ? (
              <video
                ref={videoRef}
                key={currentVideo.videoUrl}
                src={currentVideo.videoUrl}
                poster={currentVideo.posterImage}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                onTimeUpdate={handleTimeUpdate}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover object-center transition-all duration-700 brightness-[0.75] contrast-[1.1] group-hover:scale-[1.01]"
              />
            ) : (
              <img
                src={currentVideo.posterImage}
                alt={currentVideo.title}
                className="w-full h-full object-cover object-center brightness-[0.6] contrast-[1.1]"
              />
            )}

            {/* Gradient Overlays for Readability & Depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A12] via-black/20 to-black/40 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/15 to-[#0E1A12]/80 pointer-events-none" />

            {/* Top Bar: Scene Badge & Cinema Fullscreen Button */}
            <div className="absolute top-4 sm:top-6 inset-x-4 sm:inset-x-6 flex items-center justify-between z-20">
              <div className="flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-md border border-[#C5A059]/30 text-[11px] font-sans uppercase tracking-widest text-[#C5A059] font-bold rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
                <span>Chapter 0{activeVideoIndex + 1} · {currentVideo.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#C5A059] hover:border-[#C5A059] transition-all"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setIsCinemaModalOpen(true)}
                  className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:text-[#C5A059] hover:border-[#C5A059] transition-all"
                  aria-label="Open Cinema Mode"
                  title="Cinema Mode"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Center Play/Pause Trigger */}
            <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
              <button
                onClick={togglePlay}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#1B3022]/80 hover:bg-[#C5A059] text-white hover:text-[#1B3022] border border-[#C5A059]/60 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover:scale-105 pointer-events-auto shadow-2xl"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause className="w-7 h-7 fill-current" />
                ) : (
                  <Play className="w-7 h-7 fill-current ml-1" />
                )}
              </button>
            </div>

            {/* Bottom Overlay: Video Title & Live Progress */}
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 z-20 flex flex-col justify-end space-y-3">
              <div className="max-w-2xl space-y-1.5">
                <div className="text-xs uppercase tracking-widest font-sans text-[#C5A059] font-bold">
                  {currentVideo.subtitle}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#FDFCF8] font-bold leading-tight drop-shadow-md">
                  {currentVideo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#ECE8DA]/90 font-light line-clamp-2 drop-shadow">
                  {currentVideo.description}
                </p>
              </div>

              {/* Gold Progress Bar */}
              <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                <div
                  className="bg-[#C5A059] h-full transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Chapter Selector & Video Playlist Bar */}
          <div className="bg-[#132419] p-4 sm:p-6 border-t border-[#C5A059]/20">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs uppercase tracking-widest font-sans font-bold text-[#C5A059] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Select Story Chapter</span>
              </div>
              <span className="text-[11px] text-[#ECE8DA]/70 font-sans">
                {activeVideoIndex + 1} of {BISTRO_VIDEOS.length} Chapters
              </span>
            </div>

            {/* Chapter Thumbnails Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {BISTRO_VIDEOS.map((vid, idx) => {
                const isActive = activeVideoIndex === idx;
                return (
                  <button
                    key={vid.id}
                    id={`video-chapter-${vid.id}`}
                    onClick={() => handleSelectChapter(idx)}
                    className={`text-left p-3 rounded-sm transition-all duration-300 flex items-start gap-3 border ${
                      isActive
                        ? 'bg-[#1B3022] border-[#C5A059] shadow-md ring-1 ring-[#C5A059]/50'
                        : 'bg-[#0E1A12]/60 border-white/10 hover:border-[#C5A059]/40 hover:bg-[#1B3022]/50'
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="relative w-16 h-12 shrink-0 rounded-xs overflow-hidden bg-black">
                      <img
                        src={vid.posterImage}
                        alt={vid.title}
                        className={`w-full h-full object-cover ${isActive ? 'scale-105' : 'opacity-80'}`}
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5A059] fill-[#C5A059]' : 'text-white'}`} />
                      </div>
                      <span className="absolute bottom-0.5 right-0.5 text-[8px] bg-black/80 px-1 py-0.2 text-white font-mono rounded-xs">
                        {vid.duration}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="overflow-hidden space-y-0.5">
                      <div className="flex items-center gap-1 text-[10px] uppercase font-sans tracking-wider text-[#C5A059] font-bold truncate">
                        <span>0{idx + 1}</span>
                        <span>·</span>
                        <span>{vid.category}</span>
                      </div>
                      <h4 className={`text-xs font-serif font-bold truncate ${isActive ? 'text-white' : 'text-[#ECE8DA]'}`}>
                        {vid.title}
                      </h4>
                      <p className="text-[10px] text-[#ECE8DA]/60 font-light truncate">
                        {vid.tag}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ambient Controls & Action */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 text-center">
          <button
            id="video-reserve-btn"
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] hover:bg-[#D6B575] text-white text-xs sm:text-sm font-sans font-bold tracking-widest uppercase transition-all transform hover:-translate-y-0.5 shadow-xl shadow-black/60 rounded-sm"
          >
            Experience It in Person · Reserve
          </button>

          <a
            id="video-directions-btn"
            href={RESTAURANT_INFO.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 border border-[#C5A059]/50 hover:border-[#C5A059] bg-[#1B3022]/70 hover:bg-[#1B3022] text-[#FDFCF8] text-xs sm:text-sm font-sans font-bold tracking-widest uppercase transition-all backdrop-blur-sm rounded-sm"
          >
            Get Directions to Baner
          </a>
        </div>

        {/* Sensory Quote Badges */}
        <div className="pt-12 text-xs font-sans tracking-widest uppercase text-[#C5A059] font-bold flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <span>Fresh Roasts</span>
          <span>✦</span>
          <span>Warm Sourdough</span>
          <span>✦</span>
          <span>Slow Extraction</span>
          <span>✦</span>
          <span>Gentle Light</span>
        </div>
      </div>

      {/* Cinema Fullscreen Lightbox Modal */}
      {isCinemaModalOpen && (
        <div
          id="cinema-video-modal"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setIsCinemaModalOpen(false)}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsCinemaModalOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:text-[#C5A059] hover:bg-white/20 transition-all z-50"
            aria-label="Close Cinema Mode"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Modal Container */}
          <div
            className="w-full max-w-5xl bg-[#0E1A12] border border-[#C5A059]/40 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video bg-black">
              <video
                ref={cinemaVideoRef}
                src={currentVideo.videoUrl}
                poster={currentVideo.posterImage}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video Details */}
            <div className="p-6 bg-[#132419] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#C5A059]/20">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-[#C5A059] font-sans font-bold">
                  {currentVideo.category} · Chapter 0{activeVideoIndex + 1}
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  {currentVideo.title}
                </h3>
                <p className="text-xs text-[#ECE8DA]/80 font-light max-w-xl">
                  {currentVideo.description}
                </p>
              </div>

              <button
                onClick={() => {
                  setIsCinemaModalOpen(false);
                  onOpenReservation();
                }}
                className="px-6 py-3 bg-[#C5A059] text-white hover:bg-[#D6B575] text-xs uppercase font-sans font-bold tracking-widest rounded-sm shrink-0 transition-colors"
              >
                Book This Table
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
