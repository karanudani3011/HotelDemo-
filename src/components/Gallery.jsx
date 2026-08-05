import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { galleryImages, galleryCategories } from '../data/hotelData';
import LightboxModal from './LightboxModal';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.category.toLowerCase() === selectedCategory.toLowerCase());

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="gallery" className="py-16 sm:py-20 md:py-24 bg-navy-900 relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            Visual Storytelling
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            The Aurelia <span className="gold-gradient-text">Photo Showcase</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            A visual tour through our Mediterranean suites, pools, Michelin dining rooms, and thermal spa sanctuary.
          </p>
        </div>

        {/* Category Tabs — scrollable on mobile */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-8 sm:mb-10 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex-shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 min-h-[40px] ${
                selectedCategory === cat
                  ? 'bg-gold-500 text-navy-950 shadow-lg shadow-gold-500/20 scale-105'
                  : 'bg-navy-950/60 text-slate-300 hover:text-gold-300 border border-white/10 hover:border-gold-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid — 1→2→3 cols with masonry-like effect */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 space-y-4 sm:space-y-5">
          {filteredImages.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid group relative rounded-2xl overflow-hidden cursor-pointer border border-white/10 hover:border-gold-400/50 shadow-xl transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  item.size === 'tall' ? 'h-80 sm:h-96' : item.size === 'wide' ? 'h-56 sm:h-64' : 'h-56 sm:h-60'
                }`}
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-300" />

              <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shadow-lg">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400 block mb-0.5">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <LightboxModal
          images={filteredImages}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
