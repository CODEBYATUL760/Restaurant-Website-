import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Calendar, Clock, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  const mapIframeUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123543166827!2d75.8824143760447!3d22.72361102741499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!2s24%2C+Lake+View+Rd%2C+Green+Park%2C+Indore%2C+Madhya+Pradesh+452001%2C+India!5e0!3m2!1sen!2sus!4v1719999999999!5m2!1sen!2sus&theme=dark";

  return (
    <section id="contact" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Decorative Lights */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Contact details side */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Connect With Us</span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight mb-8">
                We'd Love to <br />
                <span className="text-gold-gradient italic font-normal">Welcome You</span>
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed mb-10 font-sans">
                Experience Indore's premier luxury dining hotspot. Drop in, call our hosts, or send us an instant WhatsApp to pre-arrange private rooms or custom caterings.
              </p>
            </div>

            {/* Quick cards */}
            <div className="space-y-6">
              
              {/* Phone card */}
              <a
                href="tel:+919876543210"
                className="flex items-center gap-4 p-5 rounded-2xl bg-luxury-gray border border-white/5 hover:border-gold-300/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-luxury-black border border-white/10 text-gold-300 flex items-center justify-center shrink-0 group-hover:bg-gold-500/10 group-hover:border-gold-400/30 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Call Our Host</span>
                  <span className="font-sans text-sm sm:text-base font-semibold text-white tracking-tight group-hover:text-gold-200 transition-colors">
                    +91 98765 43210
                  </span>
                </div>
              </a>

              {/* WhatsApp card */}
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-2xl bg-luxury-gray border border-white/5 hover:border-gold-300/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-luxury-black border border-white/10 text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/10 group-hover:border-emerald-400/30 transition-colors">
                  <MessageCircle className="w-5 h-5 fill-emerald-500/10" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Instant WhatsApp</span>
                  <span className="font-sans text-sm sm:text-base font-semibold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                    +91 98765 43210
                  </span>
                </div>
              </a>

              {/* Email card */}
              <a
                href="mailto:hello@therusticspoon.com"
                className="flex items-center gap-4 p-5 rounded-2xl bg-luxury-gray border border-white/5 hover:border-gold-300/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-luxury-black border border-white/10 text-gold-300 flex items-center justify-center shrink-0 group-hover:bg-gold-500/10 group-hover:border-gold-400/30 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Corporate Email</span>
                  <span className="font-sans text-sm sm:text-base font-semibold text-white tracking-tight group-hover:text-gold-200 transition-colors">
                    hello@therusticspoon.com
                  </span>
                </div>
              </a>

              {/* Address card */}
              <div className="flex items-start gap-4 p-5 rounded-2xl bg-luxury-gray border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-luxury-black border border-white/10 text-gold-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Main Estate Location</span>
                  <address className="font-sans text-sm text-white tracking-tight not-italic leading-relaxed">
                    24 Lake View Road, Green Park,<br />
                    Indore, Madhya Pradesh 452001, India
                  </address>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Google Map Panel */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <div className="glassmorphism rounded-3xl p-4 border border-white/5 shadow-2xl shadow-black relative h-[450px] w-full overflow-hidden group">
              {/* Elegant golden frame details around the map */}
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold-400/25 pointer-events-none group-hover:border-gold-300/60 transition-colors z-20" />
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold-400/25 pointer-events-none group-hover:border-gold-300/60 transition-colors z-20" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-gold-400/25 pointer-events-none group-hover:border-gold-300/60 transition-colors z-20" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-gold-400/25 pointer-events-none group-hover:border-gold-300/60 transition-colors z-20" />

              {/* Map Iframe */}
              <iframe
                src={mapIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.9) contrast(1.1) invert(0.9)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl transition-all duration-700 ease-out group-hover:scale-[1.015] group-hover:filter-none"
              />
            </div>

            {/* Timing notice */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-between bg-luxury-gray rounded-2xl p-6 border border-white/5">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-300" />
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Lunch Timings</span>
                  <strong className="text-xs text-white">12:00 PM — 4:00 PM</strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-300" />
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Dinner Timings</span>
                  <strong className="text-xs text-white">7:00 PM — 11:30 PM</strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gold-300" />
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block">Service Cycle</span>
                  <strong className="text-xs text-white">7 Days Open</strong>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
