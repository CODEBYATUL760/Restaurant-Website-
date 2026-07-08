import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Guest Experiences</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Loved By <span className="text-gold-gradient italic font-normal">Our Patrons</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-400/40 mx-auto mt-6" />
        </div>

        {/* Testimonial Active Slider Box */}
        <div className="relative min-h-[350px] md:min-h-[280px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.98, x: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="glassmorphism rounded-3xl p-8 sm:p-12 border border-white/5 relative w-full flex flex-col items-center text-center shadow-2xl shadow-black/40"
            >
              {/* Massive elegant quote icon */}
              <Quote className="absolute top-6 left-8 w-14 h-14 text-gold-500/10 fill-gold-500/5 pointer-events-none" />

              {/* Star Rating Panel */}
              <div className="flex text-gold-300 gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-300 text-gold-300" />
                ))}
              </div>

              {/* Core Feedback Review Text */}
              <p className="font-display text-base sm:text-lg md:text-xl text-gray-200 italic leading-relaxed mb-8 relative z-10 max-w-2xl">
                "{current.comment}"
              </p>

              {/* Patron Bio Details */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gold-gradient opacity-40 blur-xs" />
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="relative w-14 h-14 rounded-full object-cover border-2 border-luxury-charcoal"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-sans text-sm font-semibold text-white tracking-tight">{current.name}</h4>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400">{current.role}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Indicator & Arrows */}
        <div className="flex items-center justify-between mt-12 px-2">
          {/* Progress Indicators */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === i ? 'w-8 bg-gold-gradient' : 'w-2 bg-luxury-gray hover:bg-gold-500/30'
                }`}
                title={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className="p-3 bg-luxury-gray hover:bg-gold-gradient hover:text-luxury-black text-gray-300 rounded-full border border-white/5 transition-all duration-300 cursor-pointer"
              title="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-luxury-gray hover:bg-gold-gradient hover:text-luxury-black text-gray-300 rounded-full border border-white/5 transition-all duration-300 cursor-pointer"
              title="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
