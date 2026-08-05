import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { testimonials } from '../data/hotelData';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-16 sm:py-20 md:py-24 bg-navy-950 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            Unforgettable Memories
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            Words From Our <span className="gold-gradient-text">Cherished Guests</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            Discover why discerning travelers consistently rate Aurelia Grand as the premiere boutique sanctuary on the Amalfi Coast.
          </p>
        </div>

        {/* Review Card */}
        <div className="glass-panel rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 lg:p-12 border border-gold-500/30 shadow-2xl relative">

          <Quote className="absolute top-4 right-4 sm:top-6 sm:right-8 w-10 h-10 sm:w-16 sm:h-16 text-gold-500/10 stroke-1 pointer-events-none" />

          {/* Mobile: stacked / Desktop: side-by-side */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">

            {/* Guest Info */}
            <div className="flex flex-col items-center text-center sm:min-w-[160px]">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-gold-400 mb-3 shadow-xl flex-shrink-0">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h4 className="font-serif text-sm sm:text-base font-bold text-white">{current.name}</h4>
              <p className="text-xs text-gold-400 font-medium mt-0.5">{current.role}</p>
              <div className="mt-2 inline-flex items-center text-[10px] text-slate-300 bg-navy-950/80 px-2 py-1 rounded-full border border-white/10 text-center">
                <CheckCircle className="w-3 h-3 text-gold-400 mr-1 flex-shrink-0" />
                <span>{current.stay}</span>
              </div>
            </div>

            {/* Quote */}
            <div className="flex-1 space-y-4">
              <div className="flex text-gold-400">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-gold-400 mr-0.5" />
                ))}
              </div>

              <blockquote className="font-serif text-base sm:text-lg md:text-xl text-slate-100 italic leading-relaxed font-light">
                "{current.comment}"
              </blockquote>

              {/* Nav Controls */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === activeIndex ? 'w-8 bg-gold-400' : 'w-2 bg-white/20'
                      }`}
                      aria-label={`Go to review ${idx + 1}`}
                    />
                  ))}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrev}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/20 hover:border-gold-400 hover:text-gold-400 text-white transition-all"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-white/20 hover:border-gold-400 hover:text-gold-400 text-white transition-all"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
