import { motion } from 'motion/react';
import { Star, ArrowDown, ChevronRight, Users, Trophy } from 'lucide-react';
import { HERO_BACKGROUND } from '../data';

interface HeroProps {
  onReserveClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onReserveClick, onExploreClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Immersive zoom background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
        />
        {/* Layered cinematic vignettes and shadow scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-black/90" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-luxury-black/90" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center pt-12 flex flex-col items-center">
        {/* Five Star Micro-Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold-400/10 border border-gold-300/30 mb-6 backdrop-blur-md shadow-inner shadow-gold-400/5"
        >
          <div className="flex text-gold-300 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-gold-300 text-gold-300 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-gold-200">
            5-Star Michelin Standard
          </span>
        </motion.div>

        {/* Brand Main Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl font-semibold tracking-normal text-white mb-6 relative"
        >
          The <span className="text-gold-gradient italic font-normal">Rustic</span> Spoon
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-lg sm:text-2xl font-light tracking-[0.2em] text-gray-300 mb-10 max-w-xl text-center leading-relaxed font-sans"
        >
          Fresh Flavors, <span className="text-gold-200 font-medium">Warm Memories.</span>
        </motion.p>

        {/* Elegant Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-5 mb-16 w-full sm:w-auto"
        >
          <button
            onClick={onReserveClick}
            className="px-8 py-4 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-[0.2em] rounded-full hover:scale-105 hover:shadow-2xl hover:shadow-gold-500/20 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Reserve a Table
          </button>
          <button
            onClick={onExploreClick}
            className="px-8 py-4 bg-luxury-gray/70 text-white font-semibold text-xs uppercase tracking-[0.2em] rounded-full border border-gold-300/20 hover:bg-gold-500/10 hover:border-gold-300/60 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            Explore Menu
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Bottom Achievements Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="grid grid-cols-2 gap-10 md:gap-24 py-6 border-t border-b border-white/5 max-w-2xl w-full"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-5 h-5 text-gold-300" />
              <span className="font-sans text-xl md:text-2xl font-semibold text-white tracking-tight">1,000+</span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-400">Happy Customers</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-1">
              <Trophy className="w-5 h-5 text-gold-300" />
              <span className="font-sans text-xl md:text-2xl font-semibold text-white tracking-tight">Est. 2022</span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-400">Award-winning Diner</span>
          </div>
        </motion.div>
      </div>

      {/* Elegant scrolling prompt */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        onClick={onExploreClick}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-gray-400">Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-gold-400" />
      </motion.div>

      {/* Background Frame Borders */}
      <div className="absolute top-6 left-6 bottom-6 right-6 border border-white/[0.02] pointer-events-none z-10" />
    </section>
  );
}
