import React from 'react';
import { Waves, Sparkles, Utensils, Wine, Dumbbell, Crown, Wifi, Car, Shield, Coffee, Clock } from 'lucide-react';
import { amenitiesList } from '../data/hotelData';

const iconMap = {
  Waves, Sparkles, Utensils, Wine, Dumbbell, Crown, Wifi, Car
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-16 sm:py-20 md:py-24 bg-navy-950 relative overflow-hidden">

      {/* Background dot pattern */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            World-Class Hospitality
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            Curated Resort <span className="gold-gradient-text">Facilities</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            Indulge in an ecosystem designed exclusively for luxury, wellness, and seamless convenience.
          </p>
        </div>

        {/* Facilities Grid — 1→2→4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {amenitiesList.map((item) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-gold-500/50 hover:bg-navy-900/80 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-4 sm:mb-5 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300">
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-gold-400 mb-0.5">
                  {item.category}
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-white mb-2 group-hover:text-gold-300 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Service Strip — 1→3 columns */}
        <div className="mt-8 sm:mt-10 glass-panel rounded-2xl p-5 sm:p-6 border border-gold-500/20 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <Clock className="w-5 h-5 text-gold-400 mb-2" />
            <h4 className="text-sm font-semibold text-white">24-Hour In-Room Dining</h4>
            <p className="text-xs text-slate-400 mt-1">Fresh chef-prepared delicacies delivered to your terrace day or night.</p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <Coffee className="w-5 h-5 text-gold-400 mb-2" />
            <h4 className="text-sm font-semibold text-white">Artisanal Morning Espresso</h4>
            <p className="text-xs text-slate-400 mt-1">Complimentary Italian espresso and fresh pastries in the atrium daily.</p>
          </div>
          <div className="pt-4 md:pt-0 flex flex-col items-center">
            <Shield className="w-5 h-5 text-gold-400 mb-2" />
            <h4 className="text-sm font-semibold text-white">Private Security & VIP Privacy</h4>
            <p className="text-xs text-slate-400 mt-1">Discreet high-level security staff and encrypted guest network.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
