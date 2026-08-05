import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, ShieldCheck, CheckCircle2, BedDouble, CreditCard, Sparkles } from 'lucide-react';
import { rooms } from '../data/hotelData';

export default function BookingModal({ isOpen, onClose, selectedRoom, searchParams }) {
  const defaultRoom = selectedRoom || rooms[0];

  const [activeRoomId, setActiveRoomId] = useState(defaultRoom.id);
  const [checkIn, setCheckIn] = useState(searchParams?.checkIn || '');
  const [checkOut, setCheckOut] = useState(searchParams?.checkOut || '');
  const [guests, setGuests] = useState(searchParams?.guests || '2 Guests');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync room when prop changes
  useEffect(() => {
    if (selectedRoom) setActiveRoomId(selectedRoom.id);
  }, [selectedRoom]);

  // Set default dates
  useEffect(() => {
    if (!checkIn) {
      const today = new Date();
      setCheckIn(today.toISOString().split('T')[0]);
    }
    if (!checkOut) {
      const next = new Date();
      next.setDate(next.getDate() + 3);
      setCheckOut(next.toISOString().split('T')[0]);
    }
  }, [checkIn, checkOut]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const currentRoom = rooms.find((r) => r.id === activeRoomId) || rooms[0];

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 3;
    const diff = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  };

  const nights = calculateNights();
  const totalPrice = currentRoom.price * nights;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const inputClass = 'w-full bg-navy-950 border border-white/10 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-gold-400 transition-colors';

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center overflow-hidden">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-950/85 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Panel — bottom sheet on mobile, centered on sm+ */}
      <div className="relative w-full sm:max-w-2xl bg-navy-900 border-t sm:border border-gold-500/40 rounded-t-2xl sm:rounded-2xl shadow-2xl z-10 flex flex-col max-h-[94vh] sm:max-h-[90vh] overflow-hidden animate-fade-in">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-navy-950/80 border border-white/20 text-slate-300 hover:text-gold-400 hover:border-gold-400 transition-all"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">

          {isSuccess ? (
            <div className="p-6 sm:p-10 text-center space-y-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gold-500/20 border-2 border-gold-400 text-gold-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">Reservation Confirmed!</h3>
              <p className="text-slate-300 text-sm max-w-sm mx-auto font-light leading-relaxed">
                We look forward to welcoming you to{' '}
                <strong className="text-gold-400">Aurelia Grand</strong>. Confirmation sent to{' '}
                <span className="text-white font-medium">{email}</span>.
              </p>

              {/* Summary */}
              <div className="bg-navy-950 p-4 sm:p-5 rounded-xl border border-white/10 text-left max-w-sm mx-auto space-y-2.5 text-xs">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Reference:</span>
                  <span className="font-mono text-gold-400 font-bold">#AUR-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Suite:</span>
                  <span className="text-white font-semibold text-right ml-2">{currentRoom.title}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Dates:</span>
                  <span className="text-white text-right ml-2">{checkIn} → {checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Total:</span>
                  <span className="text-gold-400 font-serif font-bold text-base">${totalPrice}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg min-h-[48px]"
              >
                Return to Website
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-4">

              {/* Title */}
              <div className="pr-10">
                <div className="flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-0.5">
                  <Sparkles className="w-3.5 h-3.5" /> Direct Booking
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Reserve Your Stay</h3>
              </div>

              {/* Suite Select */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gold-300 font-semibold mb-1.5 flex items-center">
                  <BedDouble className="w-3.5 h-3.5 mr-1.5 text-gold-400" /> Select Suite
                </label>
                <select
                  value={activeRoomId}
                  onChange={(e) => setActiveRoomId(e.target.value)}
                  style={{ fontSize: '16px' }}
                  className={inputClass}
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} — ${r.price}/night
                    </option>
                  ))}
                </select>
              </div>

              {/* Dates & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">Check-In</label>
                  <input
                    type="date" value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    style={{ fontSize: '16px' }}
                    className={inputClass} required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">Check-Out</label>
                  <input
                    type="date" value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    style={{ fontSize: '16px' }}
                    className={inputClass} required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">Guests</label>
                  <select
                    value={guests} onChange={(e) => setGuests(e.target.value)}
                    style={{ fontSize: '16px' }}
                    className={inputClass}
                  >
                    <option value="1 Guest">1 Adult</option>
                    <option value="2 Guests">2 Adults</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4+ Guests">4+ Guests</option>
                  </select>
                </div>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                    Guest Name <span className="text-gold-400">*</span>
                  </label>
                  <input
                    type="text" placeholder="Full Legal Name"
                    value={fullName} onChange={(e) => setFullName(e.target.value)}
                    style={{ fontSize: '16px' }}
                    className={inputClass} required
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                    Email <span className="text-gold-400">*</span>
                  </label>
                  <input
                    type="email" placeholder="name@domain.com"
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    style={{ fontSize: '16px' }}
                    className={inputClass} required
                  />
                </div>
              </div>

              {/* Price Strip */}
              <div className="bg-navy-950 p-3.5 sm:p-4 rounded-xl border border-gold-500/20 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Duration: <strong className="text-white">{nights} Night{nights > 1 ? 's' : ''}</strong></div>
                  <div className="text-[10px] text-slate-500 mt-0.5">No deposit today. Pay at check-out.</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Est. Total</span>
                  <span className="font-serif text-xl sm:text-2xl font-bold text-gold-400">${totalPrice}</span>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-gold-500/25 active:scale-[0.99] transition-all flex items-center justify-center space-x-2 min-h-[52px]"
              >
                <CreditCard className="w-4 h-4" />
                <span>Complete Reservation</span>
              </button>

              <div className="text-center text-[10px] text-slate-400 flex items-center justify-center space-x-1.5">
                <ShieldCheck className="w-3 h-3 text-gold-400" />
                <span>256-Bit SSL Encrypted &bull; 100% Privacy Protected</span>
              </div>

            </form>
          )}

        </div>
      </div>
    </div>
  );
}
