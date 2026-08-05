import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { stats } from '../data/hotelData';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 bg-navy-950 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-1/4 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-gold-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Image Block */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-gold-500/20 group">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
                alt="Aurelia Grand Exterior"
                className="w-full h-64 sm:h-80 md:h-[420px] lg:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

              {/* Award Badge Overlay */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl p-3 sm:p-4 flex items-center space-x-3 border border-gold-500/30">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold-500/20 border border-gold-400 flex items-center justify-center text-gold-400 flex-shrink-0">
                  <Award className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-white text-xs sm:text-sm">Michelin Key Award 2025</h4>
                  <p className="text-[10px] sm:text-xs text-slate-300 leading-snug">Top 10 Luxury Coastal Hideaways in Europe.</p>
                </div>
              </div>
            </div>

            {/* Decorative offset border — hidden on xs to avoid overflow */}
            <div className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full border-2 border-gold-500/30 rounded-2xl -z-10" />
          </div>

          {/* Text Block */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">

            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
                Our Heritage & Vision
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight">
                Crafting Unforgettable Moments of{' '}
                <span className="gold-gradient-text">Mediterranean Grace</span>
              </h2>
            </div>

            <p className="text-slate-300 leading-relaxed font-light text-sm sm:text-base">
              Nestled along the sun-drenched sea cliffs of the Amalfi Coast,{' '}
              <strong className="text-gold-300 font-normal">Aurelia Grand Resort & Spa</strong> was founded
              in 1998 with a singular mission: to blend Italian architectural grandeur with warm, personal hospitality.
            </p>

            <p className="text-slate-400 leading-relaxed text-xs sm:text-sm font-light">
              Every detail — from hand-carved Carrara marble to custom organic aromatherapy blends — has been
              sculpted to create a serene sanctuary. Your time here is crafted to feel like a timeless masterpiece.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                'Private Cliffside Sea Access',
                '24/7 Dedicated Butler Service',
                'Organic Botanical Spa Treatments',
                'Sommelier Wine Cellar Tours'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-navy-900/60 rounded-xl p-3 border border-white/5 text-center">
                  <div className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-gold-400">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400 font-medium mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
