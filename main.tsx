import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Youtube, Utensils, Send, ArrowUp, Sparkles, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please provide your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please provide a valid email.');
      return;
    }

    setError('');
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-luxury-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/5">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#hero" className="flex items-center gap-3 group w-fit">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center p-0.5 shadow-md shadow-gold-500/20">
                <div className="w-full h-full bg-luxury-black rounded-full flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-gold-300" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-widest text-gold-200">
                  THE RUSTIC SPOON
                </span>
                <span className="text-[9px] uppercase tracking-[0.25em] text-gray-500 font-sans">
                  Est. 2022 • Indore
                </span>
              </div>
            </a>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-sans max-w-sm">
              Indore’s award-winning culinary destination. Fusing time-honored heritage spices with state-of-the-art sensory plating to curate unforgettable experiences.
            </p>

            {/* Social Icons with Gold Accents */}
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gray border border-white/5 flex items-center justify-center text-gray-400 hover:text-luxury-black hover:bg-gold-gradient hover:border-transparent transition-all duration-300 shadow-md"
                title="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gray border border-white/5 flex items-center justify-center text-gray-400 hover:text-luxury-black hover:bg-gold-gradient hover:border-transparent transition-all duration-300 shadow-md"
                title="Follow us on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-luxury-gray border border-white/5 flex items-center justify-center text-gray-400 hover:text-luxury-black hover:bg-gold-gradient hover:border-transparent transition-all duration-300 shadow-md"
                title="Subscribe to YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Sitemap Quick links */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-gold-300 font-bold">Quick Links</h4>
            <ul className="flex flex-col gap-3 font-sans text-xs text-gray-400">
              <li><a href="#about" className="hover:text-gold-200 transition-colors">Heritage Story</a></li>
              <li><a href="#why-choose-us" className="hover:text-gold-200 transition-colors">Why Choose Us</a></li>
              <li><a href="#menu" className="hover:text-gold-200 transition-colors">Our Menu</a></li>
              <li><a href="#offers" className="hover:text-gold-200 transition-colors">Special Offers</a></li>
              <li><a href="#chefs" className="hover:text-gold-200 transition-colors">Meet Our Chefs</a></li>
              <li><a href="#gallery" className="hover:text-gold-200 transition-colors">Photo Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold-200 transition-colors">Patron Reviews</a></li>
            </ul>
          </div>

          {/* Column 3: Hours of Operations */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-gold-300 font-bold">Opening Hours</h4>
            <div className="flex flex-col gap-3 font-sans text-xs text-gray-400">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Monday — Thursday</span>
                <span className="text-white font-medium">12 PM — 11 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span>Friday — Saturday</span>
                <span className="text-white font-medium">12 PM — 11:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday Brunch</span>
                <span className="text-white font-medium">11 AM — 11 PM</span>
              </div>
              <p className="text-[10px] text-gold-400/80 italic font-mono mt-2 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Table bookings are held for a maximum of 20 minutes grace.
              </p>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <h4 className="font-sans text-xs uppercase tracking-[0.25em] text-gold-300 font-bold">Spoon Newsletter</h4>
            <p className="font-sans text-xs text-gray-400 leading-normal">
              Subscribe to unlock early alerts for culinary theme nights, sommelier vaults, and exclusive holiday dines.
            </p>

            <form onSubmit={handleSubscribe} className="relative flex flex-col gap-2 mt-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="name@email.com"
                  className="w-full px-4 py-3 bg-luxury-gray border border-white/10 rounded-xl text-white text-xs font-sans focus:outline-none focus:border-gold-300 pr-12 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gold-gradient text-luxury-black flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition-transform"
                  title="Subscribe Email"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Status & Validation error */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.span
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-[10px] text-rose-400 font-sans font-medium"
                  >
                    {error}
                  </motion.span>
                )}

                {isSubscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1 text-emerald-400 text-[10px] font-sans font-medium"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>Welcome! Check your inbox for your 10% welcome invite.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Footer Base Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 mt-8 text-center text-[10px] sm:text-xs text-gray-500 font-sans gap-4">
          <p>© {currentYear} The Rustic Spoon. All Rights Reserved.</p>
          
          {/* Small mandated portfolio note requested by user */}
          <div className="flex items-center gap-1 bg-luxury-gray px-3 py-1 rounded-full border border-white/5 text-gray-400">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider">Demo Project — Created for Portfolio Purposes.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
