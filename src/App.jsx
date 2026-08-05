import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState(null);
  const [searchParams, setSearchParams] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const handleOpenBooking = (room = null) => {
    setSelectedRoomForBooking(room);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setSelectedRoomForBooking(null);
  };

  const handleSearchAvailability = (params) => {
    setSearchParams(params);
    
    // Show toast feedback
    setToastMessage(`Searching available suites for ${params.guests} (${params.checkIn} to ${params.checkOut})`);
    
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);

    // Smooth scroll to rooms section
    const roomsSection = document.getElementById('rooms');
    if (roomsSection) {
      roomsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 font-sans selection:bg-gold-500 selection:text-navy-950 relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-navy-900 border border-gold-400 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in gold-border-glow">
          <div className="w-2.5 h-2.5 rounded-full bg-gold-400 animate-ping" />
          <span className="text-xs font-semibold text-gold-300">{toastMessage}</span>
        </div>
      )}

      {/* Sticky Glass Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Page Sections */}
      <main>
        <Hero onSearchAvailability={handleSearchAvailability} />
        <About />
        <Rooms onBookRoom={handleOpenBooking} initialCategory={searchParams?.category || 'All'} />
        <Amenities />
        <Gallery />
        <Testimonials />
        <Location />
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={handleCloseBooking}
        selectedRoom={selectedRoomForBooking}
        searchParams={searchParams}
      />

    </div>
  );
}
