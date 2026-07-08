import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, MessageSquare, ShieldCheck, Mail, Phone, User, Star, CheckCircle } from 'lucide-react';
import StatusChecker from './StatusChecker';

type SeatingPreference = 'Standard Dining' | 'Private Window Booth' | 'Executive VIP Lounge' | 'Alfresco Patio Deck';

interface ReservationData {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  seating: SeatingPreference;
  specialRequest: string;
}

export default function ReservationSection() {
  const [activeTab, setActiveTab] = useState<'book' | 'check'>('book');
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    seating: 'Standard Dining',
    specialRequest: '',
  });

  const [errors, setErrors] = useState<Partial<ReservationData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ReservationData | null>(null);
  const [confirmationCode, setConfirmationCode] = useState('');

  const seatingOptions: { name: SeatingPreference; desc: string; extra: string }[] = [
    { name: 'Standard Dining', desc: 'Elegant seating in the central dining hall', extra: 'Included' },
    { name: 'Private Window Booth', desc: 'Cosy private booths overlooking the city skyline', extra: 'Highly requested' },
    { name: 'Executive VIP Lounge', desc: 'Plush velvet sofa dines with dedicated waiters', extra: '+₹500 booking fee' },
    { name: 'Alfresco Patio Deck', desc: 'Starlit open-air tables with background stream soundscapes', extra: 'Weather permitting' }
  ];

  const validateForm = (): boolean => {
    const tempErrors: Partial<ReservationData> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your full name.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Please provide your phone number.';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.replace(/\s+/g, ''))) {
      tempErrors.phone = 'Please provide a valid 10-digit phone number.';
    }
    if (!formData.date) tempErrors.date = 'Select your preferred date.';
    if (!formData.time) tempErrors.time = 'Select your dining slot.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name as keyof ReservationData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      // Simulate premium secure API transaction
      setTimeout(() => {
        const code = `RST-${Math.floor(100000 + Math.random() * 900000)}`;
        setConfirmationCode(code);
        setSubmittedData({ ...formData });
        setIsSubmitting(false);

        // Store in local storage for session history persistence
        const existingBookings = JSON.parse(localStorage.getItem('rustic_bookings') || '[]');
        localStorage.setItem('rustic_bookings', JSON.stringify([...existingBookings, { ...formData, code, timestamp: new Date().toISOString() }]));
      }, 1500);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: '2',
      date: '',
      time: '',
      seating: 'Standard Dining',
      specialRequest: '',
    });
  };

  return (
    <section id="reservation" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Reservation Text & Information Side panel */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Reservations</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight mb-6">
                Secure Your <br />
                <span className="text-gold-gradient italic font-normal">Private Seating</span>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed mb-8 font-sans">
                Whether you’re planning an intimate romantic dinner, hosting a corporate board meeting, or gathering with loved ones, lock down your preferred slot immediately.
              </p>
            </div>

            {/* Premium details block */}
            <div className="space-y-6 pt-6 border-t border-white/5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-luxury-gray border border-gold-300/10 flex items-center justify-center text-gold-300 shrink-0">
                  <Star className="w-5 h-5 fill-gold-300" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white mb-1">VIP Hospitality Standards</h4>
                  <p className="text-xs text-gray-400 leading-normal">Every reservation receives dedicated hostess greetings and tailored menu curations on-demand.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-luxury-gray border border-gold-300/10 flex items-center justify-center text-gold-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white mb-1">Strict Hygiene & Quality Checks</h4>
                  <p className="text-xs text-gray-400 leading-normal">We uphold deep sanitization protocols and coordinate table intervals to maintain supreme luxury levels.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Seating form container */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!submittedData ? (
                <motion.div
                  key="form-panel"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glassmorphism rounded-3xl p-8 sm:p-10 border border-white/5 shadow-2xl shadow-black relative"
                >
                  {/* Luxury Tab selectors */}
                  <div className="flex border-b border-white/5 mb-8">
                    <button
                      type="button"
                      onClick={() => setActiveTab('book')}
                      className={`flex-1 pb-4 text-xs uppercase tracking-[0.2em] font-mono font-semibold border-b-2 transition-all cursor-pointer ${
                        activeTab === 'book'
                          ? 'border-gold-400 text-white font-bold'
                          : 'border-transparent text-gray-500 hover:text-gold-400/50'
                      }`}
                    >
                      Book a Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('check')}
                      className={`flex-1 pb-4 text-xs uppercase tracking-[0.2em] font-mono font-semibold border-b-2 transition-all cursor-pointer ${
                        activeTab === 'check'
                          ? 'border-gold-400 text-white font-bold'
                          : 'border-transparent text-gray-500 hover:text-gold-400/50'
                      }`}
                    >
                      Check Status
                    </button>
                  </div>

                  {activeTab === 'book' ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-gold-400" /> Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Ranveer Singh"
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors"
                        />
                        {errors.name && <span className="text-rose-400 text-[10px] mt-1.5 font-sans font-medium">{errors.name}</span>}
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-gold-400" /> Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="ranveer@luxury.com"
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors"
                        />
                        {errors.email && <span className="text-rose-400 text-[10px] mt-1.5 font-sans font-medium">{errors.email}</span>}
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-gold-400" /> Contact Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors"
                        />
                        {errors.phone && <span className="text-rose-400 text-[10px] mt-1.5 font-sans font-medium">{errors.phone}</span>}
                      </div>

                      {/* Guest Count */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-gold-400" /> Number of Guests
                        </label>
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors appearance-none cursor-pointer"
                        >
                          {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                            <option key={num} value={num} className="bg-luxury-charcoal text-white">
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date input */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gold-400" /> Preferred Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors cursor-pointer"
                        />
                        {errors.date && <span className="text-rose-400 text-[10px] mt-1.5 font-sans font-medium">{errors.date}</span>}
                      </div>

                      {/* Time Slot input */}
                      <div className="flex flex-col">
                        <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-gold-400" /> Time Slot
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select Slot</option>
                          <option value="12:00 PM" className="bg-luxury-charcoal">12:00 PM - Lunch</option>
                          <option value="1:30 PM" className="bg-luxury-charcoal">1:30 PM - Lunch</option>
                          <option value="3:00 PM" className="bg-luxury-charcoal">3:00 PM - Lunch</option>
                          <option value="7:00 PM" className="bg-luxury-charcoal">7:00 PM - High Dinner</option>
                          <option value="8:30 PM" className="bg-luxury-charcoal">8:30 PM - High Dinner</option>
                          <option value="10:00 PM" className="bg-luxury-charcoal">10:00 PM - Late Night</option>
                        </select>
                        {errors.time && <span className="text-rose-400 text-[10px] mt-1.5 font-sans font-medium">{errors.time}</span>}
                      </div>

                    </div>

                    {/* Interactive Seating Selection */}
                    <div className="flex flex-col">
                      <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                        <Star className="w-3.5 h-3.5 text-gold-400" /> Seating Preference
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {seatingOptions.map((opt) => (
                          <div
                            key={opt.name}
                            onClick={() => setFormData((prev) => ({ ...prev, seating: opt.name }))}
                            className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                              formData.seating === opt.name
                                ? 'bg-gold-500/10 border-gold-400 shadow-lg shadow-gold-500/10'
                                : 'bg-luxury-gray border-white/5 hover:border-gold-300/30'
                            }`}
                          >
                            <div>
                              <span className={`text-xs font-semibold block ${formData.seating === opt.name ? 'text-gold-200' : 'text-white'}`}>
                                {opt.name}
                              </span>
                              <span className="text-[10px] text-gray-400 font-sans mt-1 block leading-normal">{opt.desc}</span>
                            </div>
                            <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase mt-3 block text-right font-medium">
                              {opt.extra}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Special request text area */}
                    <div className="flex flex-col">
                      <label className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-gold-400" /> Special Requests
                      </label>
                      <textarea
                        name="specialRequest"
                        value={formData.specialRequest}
                        onChange={handleInputChange}
                        placeholder="Celebrating an anniversary? Let us know of food allergies, cake requests, or quiet table requirements."
                        rows={3}
                        className="px-4 py-3 rounded-xl bg-luxury-gray border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-gold-300 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-gold-gradient rounded-full text-luxury-black font-semibold text-xs uppercase tracking-[0.25em] hover:scale-103 hover:shadow-xl hover:shadow-gold-500/15 active:scale-98 disabled:opacity-60 disabled:pointer-events-none transition-all duration-300 cursor-pointer"
                    >
                      {isSubmitting ? 'Verifying Secure Booking...' : 'Request Luxury Reservation'}
                    </button>

                  </form>
                  ) : (
                    <StatusChecker />
                  )}
                </motion.div>
              ) : (
                /* Success booking confirmation state */
                <motion.div
                  key="success-panel"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="glassmorphism rounded-3xl p-8 sm:p-12 border border-emerald-500/30 shadow-2xl shadow-black relative text-center"
                >
                  <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-400 animate-bounce" />
                  </div>

                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-400 mb-2 block">Reservation Guaranteed</span>
                  <h3 className="font-display text-3xl font-semibold text-white mb-6">See You Soon at <span className="text-gold-gradient">The Rustic Spoon</span></h3>

                  {/* Summary ticket */}
                  <div className="bg-luxury-gray rounded-2xl p-6 border border-white/5 text-left mb-8 space-y-4 max-w-md mx-auto">
                    <div className="flex justify-between pb-3 border-b border-white/5 text-xs font-mono tracking-wider">
                      <span className="text-gray-400 uppercase">Confirmation Code</span>
                      <span className="text-gold-300 font-bold tracking-widest">{confirmationCode}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <span className="text-gray-500 block mb-0.5">Guest Name</span>
                        <strong className="text-white font-medium">{submittedData.name}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block mb-0.5">Contact</span>
                        <strong className="text-white font-medium">{submittedData.phone}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block mb-0.5">Table Seating</span>
                        <strong className="text-white font-medium">{submittedData.seating}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block mb-0.5">Guests</span>
                        <strong className="text-white font-medium">{submittedData.guests} Diners</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block mb-0.5">Date</span>
                        <strong className="text-white font-medium">{submittedData.date}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block mb-0.5">Time Slot</span>
                        <strong className="text-white font-medium">{submittedData.time}</strong>
                      </div>
                    </div>

                    {submittedData.specialRequest && (
                      <div className="pt-3 border-t border-white/5 text-xs">
                        <span className="text-gray-500 block mb-1">Requests</span>
                        <p className="text-gray-300 italic">"{submittedData.specialRequest}"</p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed mb-8 font-sans max-w-md mx-auto">
                    A confirmation ticket has been dispatched to <strong className="text-gray-300">{submittedData.email}</strong>. Please present this luxury digital card upon arrival at the reception.
                  </p>

                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-luxury-gray hover:bg-gold-gradient hover:text-luxury-black text-gold-300 text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer"
                  >
                    Reserve Another Table
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
