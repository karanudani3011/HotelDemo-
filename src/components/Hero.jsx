import React, { useState, useEffect } from 'react';
import { Calendar, Users, ChevronRight, ChevronLeft, Search, Star, ShieldCheck } from 'lucide-react';
import { heroSlides } from '../data/hotelData';

export default function Hero({ onSearchAvailability }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const today = new Date();
    const nextDate = new Date();
    nextDate.setDate(today.getDate() + 3);
    setCheckIn(today.toISOString().split('T')[0]);
    setCheckOut(nextDate.toISOString().split('T')[0]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchAvailability({ checkIn, checkOut, guests });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      {/* Background Image Carousel */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={idx === 0 ? 'eager' : 'lazy'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/65 to-navy-950/30" />
        </div>
      ))}

      {/* Slide Arrow Controls — desktop only */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex justify-between pointer-events-none">
        <button
          onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
          className="pointer-events-auto w-12 h-12 rounded-full border border-white/20 bg-navy-950/40 backdrop-blur-md text-white flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="pointer-events-auto w-12 h-12 rounded-full border border-white/20 bg-navy-950/40 backdrop-blur-md text-white flex items-center justify-center hover:border-gold-400 hover:text-gold-400 transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Dot Indicators */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-8 bg-gold-400' : 'w-2 bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center pt-28 pb-44 sm:pt-32 sm:pb-48 md:pt-36 md:pb-52">

        {/* Rating Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-navy-900/80 border border-gold-500/30 backdrop-blur-md mb-5 sm:mb-6">
          <div className="flex text-gold-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-gold-400" />
            ))}
          </div>
          <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold text-slate-200">
            5-Star Luxury Amalfi Coast Resort
          </span>
        </div>

        {/* Slide Title */}
        <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-4 sm:mb-6">
          <span className="gold-gradient-text block mb-1 font-normal italic">
            {heroSlides[currentSlide].title}
          </span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-xl mx-auto mb-8 sm:mb-10 font-light leading-relaxed px-2">
          {heroSlides[currentSlide].subtitle}
        </p>

        {/* Availability Search Bar */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 shadow-2xl gold-border-glow">
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3 lg:gap-4 items-end text-left">

            {/* Check-In */}
            <div>
              <label className="flex items-center text-[10px] sm:text-xs uppercase tracking-wider text-gold-300 font-semibold mb-1.5">
                <Calendar className="w-3 h-3 mr-1 text-gold-400" />
                Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                style={{ fontSize: '16px' }}
                className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-3 py-3 text-slate-100 text-sm focus:outline-none focus:border-gold-400 transition-colors appearance-none"
                required
              />
            </div>

            {/* Check-Out */}
            <div>
              <label className="flex items-center text-[10px] sm:text-xs uppercase tracking-wider text-gold-300 font-semibold mb-1.5">
                <Calendar className="w-3 h-3 mr-1 text-gold-400" />
                Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                style={{ fontSize: '16px' }}
                className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-3 py-3 text-slate-100 text-sm focus:outline-none focus:border-gold-400 transition-colors appearance-none"
                required
              />
            </div>

            {/* Guests */}
            <div>
              <label className="flex items-center text-[10px] sm:text-xs uppercase tracking-wider text-gold-300 font-semibold mb-1.5">
                <Users className="w-3 h-3 mr-1 text-gold-400" />
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                style={{ fontSize: '16px' }}
                className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-3 py-3 text-slate-100 text-sm focus:outline-none focus:border-gold-400 transition-colors appearance-none cursor-pointer"
              >
                <option value="1 Guest">1 Adult</option>
                <option value="2 Guests">2 Adults</option>
                <option value="3 Guests">3 Guests / Family</option>
                <option value="4+ Guests">4+ Guests / Suite</option>
              </select>
            </div>

            {/* Submit CTA */}
            <div>
              <button
                type="submit"
                className="w-full py-3 mt-1 sm:mt-0 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950 font-bold uppercase tracking-wider text-xs rounded-lg shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 min-h-[48px]"
              >
                <Search className="w-4 h-4" />
                <span>Check Rates</span>
              </button>
            </div>

          </form>

          {/* Quick Perks */}
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-[11px] text-slate-400">
            <span className="flex items-center">
              <ShieldCheck className="w-3 h-3 text-gold-400 mr-1" /> Best Rate Guarantee
            </span>
            <span className="hidden sm:block">&bull;</span>
            <span className="hidden sm:block">Free Cancellation Up to 48 Hours</span>
            <span className="hidden md:block">&bull;</span>
            <span className="hidden md:block">Includes Complimentary Breakfast</span>
          </div>
        </div>

      </div>
    </section>
  );
}
