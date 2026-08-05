import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Phone, Calendar } from 'lucide-react';
import { hotelDetails } from '../data/hotelData';

export default function Navbar({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'rooms', 'amenities', 'gallery', 'testimonials', 'location', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Rooms & Suites', href: '#rooms', id: 'rooms' },
    { name: 'Amenities', href: '#amenities', id: 'amenities' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Location', href: '#location', id: 'location' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar — desktop only */}
      <div className="bg-navy-950/90 text-slate-300 text-xs py-2 px-4 border-b border-gold-500/20 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-gold-400">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
              World Luxury Hotel Awards 2025 Winner
            </span>
            <span className="text-slate-500">|</span>
            <span>Check-in: {hotelDetails.checkIn} &bull; Check-out: {hotelDetails.checkOut}</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href={`tel:${hotelDetails.phone}`} className="hover:text-gold-400 transition-colors flex items-center">
              <Phone className="w-3 h-3 mr-1.5 text-gold-400" />
              {hotelDetails.phone}
            </a>
            <span className="text-slate-500">|</span>
            <span className="text-gold-300 font-medium">Concierge 24/7</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-900/95 backdrop-blur-md shadow-2xl py-3 border-b border-gold-500/20'
            : 'bg-gradient-to-b from-navy-950/90 via-navy-950/50 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <a href="#hero" className="group flex items-center space-x-2.5 focus:outline-none flex-shrink-0">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gold-500/40 bg-navy-950/80 flex items-center justify-center group-hover:border-gold-400 transition-all duration-300 shadow-lg shadow-gold-500/10">
              <span className="font-serif text-gold-400 font-bold text-lg md:text-xl group-hover:scale-110 transition-transform">A</span>
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl md:text-2xl font-bold tracking-widest text-slate-100 block group-hover:text-gold-400 transition-colors leading-none">
                AURELIA
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-gold-400 block font-medium">
                Resort & Spa
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-all duration-300 relative py-1 whitespace-nowrap ${
                  activeSection === link.id
                    ? 'text-gold-400 font-semibold'
                    : 'text-slate-200 hover:text-gold-300'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Book Now Button */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-full shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Calendar className="w-3.5 h-3.5 mr-2 stroke-[2.5]" />
              Book Now
            </button>
          </div>

          {/* Mobile / Tablet Right Controls */}
          <div className="lg:hidden flex items-center space-x-2">
            {/* Book button for sm+ (hidden on xs) */}
            <button
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-navy-950 bg-gold-400 rounded-full hover:bg-gold-300 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              Book Now
            </button>

            {/* Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-200 hover:text-gold-400 rounded-xl focus:outline-none bg-navy-900/70 border border-gold-500/20 transition-colors"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Slide-in Panel */}
        <nav
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-xs bg-navy-900 border-l border-gold-500/30 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 flex-shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full border border-gold-400 bg-navy-950 flex items-center justify-center">
                <span className="font-serif text-gold-400 font-bold text-sm">A</span>
              </div>
              <span className="font-serif text-base font-bold text-slate-100 tracking-wider">AURELIA GRAND</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-gold-400 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links — scrollable */}
          <div className="flex-1 overflow-y-auto py-4 px-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between min-h-[52px] text-base font-medium border-b border-white/5 transition-all ${
                  activeSection === link.id
                    ? 'text-gold-400 font-semibold border-gold-400/20'
                    : 'text-slate-300 hover:text-gold-300'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                )}
              </a>
            ))}
          </div>

          {/* Drawer Footer Actions */}
          <div className="px-6 py-6 border-t border-white/10 flex-shrink-0 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3.5 text-xs uppercase tracking-widest font-bold text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 rounded-xl shadow-lg shadow-gold-500/20"
            >
              Reserve Your Stay
            </button>
            <div className="text-center text-[11px] text-slate-500">
              Best Rate Guarantee &bull; Direct Booking
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
