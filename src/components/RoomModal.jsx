import React, { useState } from 'react';
import { X, Check, Star, Users, Maximize, BedDouble, Calendar, Sparkles } from 'lucide-react';

export default function RoomModal({ room, onClose, onBookRoom }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={room.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Sheet */}
      <div className="relative w-full sm:max-w-4xl bg-navy-900 border-t sm:border border-gold-500/30 rounded-t-2xl sm:rounded-2xl shadow-2xl z-10 flex flex-col max-h-[92vh] sm:max-h-[88vh] overflow-hidden animate-fade-in">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-navy-950/80 border border-white/20 text-slate-300 hover:text-gold-400 hover:border-gold-400 transition-all"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          <div className="flex flex-col lg:flex-row">

            {/* Image Gallery Column */}
            <div className="lg:w-[55%] bg-navy-950 p-4 flex flex-col gap-3 flex-shrink-0">

              {/* Main Image */}
              <div className="relative h-52 sm:h-64 md:h-72 rounded-xl overflow-hidden border border-white/10">
                <img
                  src={room.images[activeImageIndex]}
                  alt={room.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-gold-500 text-navy-950 text-[10px] font-bold uppercase tracking-wider rounded-md">
                  {room.badge}
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="grid grid-cols-3 gap-2">
                {room.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-16 sm:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      idx === activeImageIndex
                        ? 'border-gold-400 opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Info Column */}
            <div className="lg:w-[45%] p-4 sm:p-6 flex flex-col">

              <div className="flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-1">
                <span>{room.category}</span>
                <span>&bull;</span>
                <span className="flex items-center text-slate-300">
                  <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400 mr-1" />
                  {room.rating}
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3">
                {room.title}
              </h3>

              {/* Specs */}
              <div className="flex flex-wrap gap-3 py-3 my-3 border-y border-white/10 text-xs text-slate-300">
                <span className="flex items-center">
                  <Maximize className="w-3.5 h-3.5 mr-1.5 text-gold-400" />{room.size}
                </span>
                <span className="flex items-center">
                  <Users className="w-3.5 h-3.5 mr-1.5 text-gold-400" />{room.guests}
                </span>
                <span className="flex items-center">
                  <BedDouble className="w-3.5 h-3.5 mr-1.5 text-gold-400" />{room.bed}
                </span>
              </div>

              {/* Price */}
              <div className="mb-3">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-gold-400">${room.price}</span>
                <span className="text-xs text-slate-400 font-light"> / night</span>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-300 leading-relaxed font-light mb-4">
                {room.fullDesc}
              </p>

              {/* Amenities */}
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-300 mb-2.5 flex items-center">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Amenities & Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-200 mb-6">
                {room.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Book CTA */}
              <div className="mt-auto pt-4 border-t border-white/10">
                <button
                  onClick={() => {
                    onClose();
                    onBookRoom(room);
                  }}
                  className="w-full py-3.5 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-gold-500/20 transition-all flex items-center justify-center space-x-2 min-h-[52px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Suite</span>
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
