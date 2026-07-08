import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    }
  };

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Visual Stories</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Our <span className="text-gold-gradient italic font-normal">Photo Gallery</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-400/40 mx-auto mt-6" />
        </div>

        {/* Masonry Styled Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-white/5 shadow-lg ${item.spanClass}`}
            >
              {/* Image with zoom effect */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-black/30 to-transparent opacity-60 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Interactive Info Block */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold-300 mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </span>
                <h3 className="font-sans text-base font-semibold text-white tracking-tight opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.title}
                </h3>
              </div>

              {/* Top Right Maximize Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold-gradient hover:text-luxury-black">
                <Maximize2 className="w-4 h-4 text-white hover:text-luxury-black transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox / Slideshow Popup */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            {/* Corner Decorative Lines */}
            <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-gold-400/30 pointer-events-none" />
            <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-gold-400/30 pointer-events-none" />
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-gold-400/30 pointer-events-none" />
            <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-gold-400/30 pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold-gradient hover:text-luxury-black text-white cursor-pointer z-51 transition-all duration-300"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Lightbox Frame */}
            <div className="relative max-w-5xl w-full flex flex-col items-center">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-video max-h-[75vh] rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={GALLERY_ITEMS[lightboxIndex].image}
                  alt={GALLERY_ITEMS[lightboxIndex].title}
                  className="w-full h-full object-contain bg-luxury-black"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitles inside Slide */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-300">
                    {GALLERY_ITEMS[lightboxIndex].category}
                  </span>
                  <h4 className="font-sans text-lg font-medium text-white tracking-wide mt-1">
                    {GALLERY_ITEMS[lightboxIndex].title}
                  </h4>
                </div>
              </motion.div>

              {/* Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 border border-white/10 hover:bg-gold-gradient hover:text-luxury-black text-white rounded-full z-51 transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 border border-white/10 hover:bg-gold-gradient hover:text-luxury-black text-white rounded-full z-51 transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
