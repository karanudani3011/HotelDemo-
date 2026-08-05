import React from 'react';
import { MapPin, Navigation, Plane, Compass, Landmark, Sparkles, Clock, Car } from 'lucide-react';
import { hotelDetails, nearbyAttractions } from '../data/hotelData';

const attractionIconMap = { Plane, Compass, Landmark, Sparkles };

export default function Location() {
  return (
    <section id="location" className="py-16 sm:py-20 md:py-24 bg-navy-900 relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            Prime Coastal Location
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            Discover the <span className="gold-gradient-text">Amalfi Coast</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            Situated on cliffside terraces with commanding views of the Tyrrhenian Sea, minutes from historic harbors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">

          {/* Map — full width on mobile, 7/12 on desktop */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-3 sm:p-4 border border-white/10 shadow-2xl">
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-1 px-1 py-2 mb-3 border-b border-white/10 text-xs">
              <div className="flex items-center text-gold-400 font-semibold">
                <MapPin className="w-3.5 h-3.5 mr-1.5 flex-shrink-0" />
                <span className="line-clamp-1">{hotelDetails.address}</span>
              </div>
              <span className="text-slate-400 font-mono text-[10px] flex-shrink-0">40.63°N, 14.60°E</span>
            </div>

            {/* Embedded Map */}
            <div className="relative w-full h-56 sm:h-72 md:h-80 lg:h-96 rounded-xl overflow-hidden border border-gold-500/20">
              <iframe
                title="Aurelia Grand Hotel Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24177.34862590209!2d14.59379893049104!3d40.6333465809794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133b97b0a7019777%3A0xb35a0f0fa4770281!2sAmalfi%2C%20SA%2C%20Italy!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Floating Badge */}
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-[260px] bg-navy-950/90 backdrop-blur-md p-2.5 sm:p-3 rounded-xl border border-gold-500/30 text-xs shadow-lg">
                <div className="font-serif font-bold text-white text-xs mb-0.5">Helicopter Pad Available</div>
                <p className="text-[10px] text-slate-300 leading-snug">15-min aerial transfer from Naples International Airport.</p>
              </div>
            </div>
          </div>

          {/* Attraction Cards — below map on mobile */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">

            <div className="flex items-center justify-between mb-2">
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white">Nearby Excursions</h3>
              <span className="text-xs text-gold-400 font-medium flex items-center">
                <Navigation className="w-3.5 h-3.5 mr-1" /> Transfers
              </span>
            </div>

            {nearbyAttractions.map((item, idx) => {
              const IconComp = attractionIconMap[item.icon] || MapPin;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-xl p-3.5 sm:p-4 border border-white/10 hover:border-gold-500/40 transition-all duration-300"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gold-500/10 border border-gold-400/30 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <IconComp className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <h4 className="font-serif font-semibold text-white text-xs sm:text-sm leading-snug line-clamp-2">
                          {item.name}
                        </h4>
                        <span className="flex-shrink-0 text-xs font-bold text-gold-400 bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">
                          {item.distance}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 font-light mb-1.5 leading-snug">
                        {item.description}
                      </p>
                      <div className="flex items-center text-[11px] text-slate-400">
                        <Clock className="w-3 h-3 text-gold-400 mr-1" />
                        {item.travelTime}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Shuttle Note */}
            <div className="bg-navy-950/80 rounded-xl p-3.5 sm:p-4 border border-gold-500/20 text-xs text-slate-300 flex items-start space-x-3">
              <Car className="w-4 h-4 sm:w-5 sm:h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Private Mercedes Shuttle: </span>
                Complimentary luxury chauffeur service available hourly for all hotel guests.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
