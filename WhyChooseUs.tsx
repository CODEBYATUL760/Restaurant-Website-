import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Utensils } from 'lucide-react';

export default function LoadingScreen({ onFinished }: { onFinished: () => void; key?: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onFinished();
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onFinished]);

  return (
    <motion.div
      id="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 bg-luxury-black z-50 flex flex-col items-center justify-center"
    >
      <div className="relative flex flex-col items-center max-w-md px-6 text-center">
        {/* Animated Background Glow */}
        <div className="absolute -inset-10 bg-gold-500/10 rounded-full blur-3xl opacity-50 animate-pulse" />

        {/* Brand Icon with luxurious spinning gold borders */}
        <div className="relative mb-8 p-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-gold-300/30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border border-gold-200/50"
          />
          <div className="relative w-16 h-16 bg-luxury-charcoal rounded-full flex items-center justify-center border border-gold-300/40 shadow-lg shadow-gold-500/10">
            <Utensils className="w-8 h-8 text-gold-300" />
          </div>
        </div>

        {/* Restaurant Name with customized luxury display font */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-4xl sm:text-5xl tracking-widest text-gold-200 mb-2 font-medium"
        >
          THE RUSTIC SPOON
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-sans text-xs uppercase tracking-[0.25em] text-gray-400 mb-8"
        >
          Fresh Flavors, Warm Memories
        </motion.p>

        {/* Luxury Loading Bar */}
        <div className="w-64 h-[2px] bg-luxury-gray rounded-full overflow-hidden mb-3 relative">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gold-gradient rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        {/* Progress Value */}
        <motion.span
          className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold-300/80"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Establishing Ambience {Math.min(progress, 100)}%
        </motion.span>
      </div>

      {/* Aesthetic corner borders to symbolize premium boutique framing */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-400/20" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-gold-400/20" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-gold-400/20" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-400/20" />
    </motion.div>
  );
}
