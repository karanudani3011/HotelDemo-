import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ images, activeIndex, onClose, onPrev, onNext }) {
  if (activeIndex === null || !images[activeIndex]) return null;

  const currentItem = images[activeIndex];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  // Touch swipe
  useEffect(() => {
    let touchStartX = null;
    const onTouchStart = (e) => { touchStartX = e.touches[0].clientX; };
    const onTouchEnd = (e) => {
      if (touchStartX === null) return;
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? onNext() : onPrev();
      }
      touchStartX = null;
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950/97 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-white/10 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 transition-all"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev Button */}
      <button
        onClick={onPrev}
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-white/10 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 transition-all"
        aria-label="Previous"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-white/10 hover:bg-gold-500 text-white hover:text-navy-950 border border-white/20 transition-all"
        aria-label="Next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Main Image */}
      <div className="w-full px-14 sm:px-20 flex flex-col items-center justify-center gap-4">
        <img
          src={currentItem.image}
          alt={currentItem.title}
          className="max-w-full max-h-[68vh] object-contain rounded-xl shadow-2xl border border-gold-500/20"
          draggable={false}
        />

        {/* Caption */}
        <div className="text-center px-4">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-gold-400 font-semibold block mb-0.5">
            {currentItem.category}
          </span>
          <h3 className="font-serif text-base sm:text-xl font-bold text-white">
            {currentItem.title}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {activeIndex + 1} / {images.length}
          </p>
        </div>
      </div>
    </div>
  );
}
