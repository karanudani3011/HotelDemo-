import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck, Globe } from 'lucide-react';
import { hotelDetails } from '../data/hotelData';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', inquiryType: 'General Reservation Inquiry', message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = 'Full name is required';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email address';
    if (!formData.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ fullName: '', email: '', phone: '', inquiryType: 'General Reservation Inquiry', message: '' });
        setSubmitted(false);
      }, 6000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const inputClass = (field) =>
    `w-full bg-navy-950/80 border rounded-lg px-4 py-3 text-slate-100 text-base focus:outline-none transition-colors ${
      errors[field] ? 'border-red-500' : 'border-white/10 focus:border-gold-400'
    }`;

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-navy-950 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 block mb-2">
            Personalized Service
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4">
            Connect With Our <span className="gold-gradient-text">Concierge Desk</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light px-2">
            Available 24/7 for suite bookings, private dining, helicopter transfers, and custom itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">

          {/* Contact Info Panel */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-5 sm:p-6 md:p-8 border border-gold-500/30 shadow-2xl space-y-5">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                Aurelia Grand Resort & Spa
              </h3>

              {[
                { icon: MapPin, label: 'Resort Location', value: hotelDetails.address, isLink: false },
                { icon: Phone, label: 'Telephone & WhatsApp', value: hotelDetails.phone, href: `tel:${hotelDetails.phone}` },
                { icon: Mail, label: 'Inquiry Email', value: hotelDetails.email, href: `mailto:${hotelDetails.email}` },
                { icon: Clock, label: 'Reception Hours', value: '24 Hours / 7 Days a Week', isLink: false },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start space-x-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gold-500/10 border border-gold-400/30 text-gold-400 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</h4>
                    {href ? (
                      <a href={href} className="text-xs sm:text-sm text-gold-400 hover:underline mt-0.5 block">{value}</a>
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-200 mt-0.5">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Social Links */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Follow Our Journal
                </h4>
                <div className="flex space-x-3">
                  {[
                    {
                      label: 'Instagram', href: hotelDetails.socials.instagram,
                      svg: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    },
                    {
                      label: 'Facebook', href: hotelDetails.socials.facebook,
                      svg: <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
                    },
                    {
                      label: 'Web/X', href: hotelDetails.socials.twitter,
                      component: <Globe className="w-4 h-4" />
                    }
                  ].map(({ label, href, svg, component }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-navy-900 border border-white/10 text-slate-300 hover:text-gold-400 hover:border-gold-400 transition-all"
                    >
                      {component || (
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">{svg}</svg>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-5 sm:p-6 md:p-8 border border-white/10 shadow-2xl">

            {submitted ? (
              <div className="py-10 text-center space-y-4 animate-fade-in">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold-500/20 border border-gold-400 text-gold-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Inquiry Received</h3>
                <p className="text-sm text-slate-300 max-w-sm mx-auto font-light leading-relaxed">
                  Our Head Concierge will contact you at{' '}
                  <strong className="text-white">{formData.email}</strong> within 2 hours.
                </p>
                <div className="inline-flex items-center text-xs text-gold-300 bg-navy-950 px-4 py-2 rounded-full border border-gold-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                  Reference #AUG-{Math.floor(100000 + Math.random() * 900000)}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-4">Send a Direct Message</h3>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                      Full Name <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="text" name="fullName" value={formData.fullName}
                      onChange={handleChange} placeholder="John Smith"
                      style={{ fontSize: '16px' }}
                      className={inputClass('fullName')}
                    />
                    {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                      Email <span className="text-gold-400">*</span>
                    </label>
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="john@domain.com"
                      style={{ fontSize: '16px' }}
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Phone + Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel" name="phone" value={formData.phone}
                      onChange={handleChange} placeholder="+1 555 000 0000"
                      style={{ fontSize: '16px' }}
                      className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3 text-slate-100 text-base focus:outline-none focus:border-gold-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      name="inquiryType" value={formData.inquiryType}
                      onChange={handleChange}
                      style={{ fontSize: '16px' }}
                      className="w-full bg-navy-950/80 border border-white/10 rounded-lg px-4 py-3 text-slate-100 text-base focus:outline-none focus:border-gold-400 transition-colors"
                    >
                      <option>General Reservation Inquiry</option>
                      <option>Suite Customization & Special Request</option>
                      <option>Private Dining & Michelin Event</option>
                      <option>Helicopter & Yacht Transfer</option>
                      <option>Weddings & Private Celebrations</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-300 font-semibold mb-1.5">
                    Message <span className="text-gold-400">*</span>
                  </label>
                  <textarea
                    name="message" rows="4" value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your trip dates, preferences, or special requirements..."
                    style={{ fontSize: '16px' }}
                    className={`resize-none ${inputClass('message')}`}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950 font-bold uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 active:scale-[0.99] transition-all flex items-center justify-center space-x-2 min-h-[52px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send to Concierge</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
