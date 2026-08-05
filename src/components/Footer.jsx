import React, { useState } from 'react';
import { Send, CheckCircle2, Heart } from 'lucide-react';
import { hotelDetails } from '../data/hotelData';

export default function Footer({ onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email && /\S+@\S+\.\S+/.test(email)) {
      setSubscribed(true);
      setTimeout(() => { setEmail(''); setSubscribed(false); }, 5000);
    }
  };

  return (
    <footer className="bg-navy-950 border-t border-gold-500/20 text-slate-300">

      {/* Newsletter Banner */}
      <div className="border-b border-white/10 py-12 sm:py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-gold-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 shadow-2xl text-center lg:text-left">

            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-1">
                The Aurelia Gazette
              </span>
              <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                Subscribe to Exclusive Offers
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                Receive private seasonal packages, early villa access, and Michelin dining invitations.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center justify-center space-x-2 text-gold-400 text-xs font-semibold bg-navy-950 px-5 py-3.5 rounded-full border border-gold-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Welcome to the Aurelia Society!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 w-full">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address..."
                    style={{ fontSize: '16px' }}
                    className="bg-navy-950/90 border border-white/20 rounded-full px-5 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-400 flex-1 min-w-0"
                    required
                  />
                  <button
                    type="submit"
                    className="flex-shrink-0 px-5 py-3 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 text-xs font-bold uppercase tracking-widest rounded-full shadow-lg hover:shadow-gold-500/30 transition-all flex items-center justify-center space-x-2 min-h-[48px]"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Main Links Grid */}
      <div className="py-12 sm:py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 md:col-span-4 lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-full border border-gold-400 bg-navy-900 flex items-center justify-center shadow-lg">
                <span className="font-serif text-gold-400 font-bold text-lg">A</span>
              </div>
              <div>
                <span className="font-serif text-xl font-bold tracking-widest text-slate-100 block leading-none">AURELIA</span>
                <span className="text-[9px] tracking-[0.3em] uppercase text-gold-400 block font-medium">Resort & Spa</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light max-w-xs">
              An iconic Mediterranean sanctuary on Amalfi's clifflines. Recognized worldwide for timeless elegance and bespoke hospitality.
            </p>
            <button
              onClick={onOpenBooking}
              className="inline-block px-5 py-2.5 bg-navy-900 border border-gold-500/40 text-gold-400 hover:bg-gold-500 hover:text-navy-950 text-xs font-bold uppercase tracking-widest rounded-full transition-all min-h-[44px]"
            >
              Instant Reservation
            </button>
          </div>

          {/* Resort Nav */}
          <div>
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-gold-500/20">
              Resort
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li><a href="#about" className="hover:text-gold-400 transition-colors py-1 block">Our Heritage</a></li>
              <li><a href="#rooms" className="hover:text-gold-400 transition-colors py-1 block">Suites & Villas</a></li>
              <li><a href="#amenities" className="hover:text-gold-400 transition-colors py-1 block">Spa & Pool</a></li>
              <li><a href="#gallery" className="hover:text-gold-400 transition-colors py-1 block">Photo Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold-400 transition-colors py-1 block">Guest Reviews</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-gold-500/20">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li><span className="hover:text-gold-400 transition-colors py-1 block cursor-pointer">Michelin Dining</span></li>
              <li><span className="hover:text-gold-400 transition-colors py-1 block cursor-pointer">Rooftop Lounge</span></li>
              <li><span className="hover:text-gold-400 transition-colors py-1 block cursor-pointer">Yacht Charters</span></li>
              <li><span className="hover:text-gold-400 transition-colors py-1 block cursor-pointer">Helicopter Transfer</span></li>
              <li><span className="hover:text-gold-400 transition-colors py-1 block cursor-pointer">Spa Treatments</span></li>
            </ul>
          </div>

          {/* Contact — hidden on smallest, shown from sm */}
          <div className="col-span-2 sm:col-span-1 md:hidden lg:block">
            <h4 className="font-serif text-xs font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-gold-500/20">
              Contact
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400 font-light">
              <p className="leading-snug">{hotelDetails.address}</p>
              <p><a href={`tel:${hotelDetails.phone}`} className="text-gold-400 hover:underline">{hotelDetails.phone}</a></p>
              <p><a href={`mailto:${hotelDetails.email}`} className="text-gold-400 hover:underline break-all">{hotelDetails.email}</a></p>
              <p className="text-[11px]">
                Check-In: <span className="text-slate-300">{hotelDetails.checkIn}</span>
                {' '}&bull;{' '}
                Check-Out: <span className="text-slate-300">{hotelDetails.checkOut}</span>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="py-5 border-t border-white/10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center flex-wrap justify-center sm:justify-start gap-1">
            <span>&copy; {new Date().getFullYear()} Aurelia Grand Resort & Spa. Crafted with</span>
            <Heart className="w-3 h-3 text-gold-400 fill-gold-400 mx-0.5" />
            <span>for luxury travelers.</span>
          </div>
          <div className="flex items-center flex-wrap justify-center gap-3 text-[11px]">
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-slate-600">&bull;</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-slate-600">&bull;</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
