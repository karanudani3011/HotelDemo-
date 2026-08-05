import React, { useState } from 'react';
import { Star, Users, Maximize, BedDouble, Eye, Calendar, Check } from 'lucide-react';
import { rooms, roomCategories } from '../data/hotelData';
import RoomModal from './RoomModal';

export default function Rooms({ onBookRoom, initialCategory = 'All' }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRoomForModal, setSelectedRoomForModal] = useState(null);

  const filteredRooms = selectedCategory === 'All'
    ? rooms
    : rooms.filter((r) => r.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="rooms" className="py-16 sm:py-20 md:py-24 bg-navy-900 relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            Accommodations & Suites
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            Designed for <span className="gold-gradient-text">Absolute Indulgence</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            Every suite offers breathtaking coastal panoramas, custom Italian furnishings, and round-the-clock personal butler service.
          </p>
        </div>

        {/* Category Tabs — horizontally scrollable on mobile */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-10 sm:mb-12 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
          {roomCategories.map((cat) => (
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

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="glass-card rounded-2xl overflow-hidden border border-white/10 hover:border-gold-500/40 transition-all duration-500 group flex flex-col hover:-translate-y-1 shadow-xl"
            >
              {/* Room Image */}
              <div className="relative h-56 sm:h-60 md:h-64 overflow-hidden flex-shrink-0">
                <img
                  src={room.images[0]}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80" />

                <div className="absolute top-3 left-3 px-2.5 py-1 bg-navy-950/80 backdrop-blur-md border border-gold-500/30 text-gold-400 text-[10px] font-bold uppercase tracking-wider rounded-full">
                  {room.badge}
                </div>
                <div className="absolute top-3 right-3 px-2 py-1 bg-navy-950/80 backdrop-blur-md text-white text-xs font-semibold rounded-full flex items-center space-x-1 border border-white/10">
                  <Star className="w-3 h-3 fill-gold-400 text-gold-400" />
                  <span>{room.rating}</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="font-serif text-xl sm:text-2xl font-bold text-white">${room.price}</span>
                  <span className="text-xs text-slate-300 font-light"> / night</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-1.5 group-hover:text-gold-400 transition-colors">
                  {room.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 font-light leading-relaxed mb-3">
                  {room.shortDesc}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap items-center gap-3 py-2.5 border-y border-white/10 text-xs text-slate-300 mb-3">
                  <span className="flex items-center">
                    <Maximize className="w-3.5 h-3.5 mr-1 text-gold-400" />{room.size}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-3.5 h-3.5 mr-1 text-gold-400" />{room.guests}
                  </span>
                  <span className="flex items-center">
                    <BedDouble className="w-3.5 h-3.5 mr-1 text-gold-400" />{room.bed}
                  </span>
                </div>

                {/* Feature Badges */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {room.amenities.slice(0, 3).map((am, i) => (
                    <span key={i} className="px-2 py-0.5 bg-navy-950/60 border border-white/5 rounded text-[10px] text-slate-300 flex items-center">
                      <Check className="w-2.5 h-2.5 mr-1 text-gold-400" />{am}
                    </span>
                  ))}
                  {room.amenities.length > 3 && (
                    <span className="px-2 py-0.5 bg-navy-950/60 border border-white/5 rounded text-[10px] text-gold-400">
                      +{room.amenities.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-auto grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setSelectedRoomForModal(room)}
                    className="py-3 px-2 bg-navy-950 hover:bg-navy-800 text-slate-200 border border-gold-500/30 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 min-h-[48px]"
                  >
                    <Eye className="w-3.5 h-3.5 text-gold-400" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => onBookRoom(room)}
                    className="py-3 px-2 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 min-h-[48px]"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Room Detail Modal */}
      {selectedRoomForModal && (
        <RoomModal
          room={selectedRoomForModal}
          onClose={() => setSelectedRoomForModal(null)}
          onBookRoom={(room) => {
            setSelectedRoomForModal(null);
            onBookRoom(room);
          }}
        />
      )}
    </section>
  );
}
