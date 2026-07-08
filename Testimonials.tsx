import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Flame, Star, Clock, ShoppingCart } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function MenuSection() {
  const categories: MenuItem['category'][] = [
    'STARTERS',
    'MAIN COURSE',
    'PIZZA',
    'PASTA',
    'DESSERTS',
    'BEVERAGES',
  ];

  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('STARTERS');
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterSpecials, setFilterSpecials] = useState(false);

  // Filter items based on selected category & dietary toggles
  const filteredItems = MENU_ITEMS.filter((item) => {
    if (item.category !== activeCategory) return false;
    if (filterVegOnly && !item.isVegetarian) return false;
    if (filterSpecials && !item.isChefSpecial) return false;
    return true;
  });

  return (
    <section id="menu" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative Ornaments */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Gastronomic Selections</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Discover Our <span className="text-gold-gradient italic font-normal">Exquisite Menu</span>
          </h2>
          <p className="text-gray-400 text-sm mt-4 font-sans leading-relaxed">
            Every dish is an immersive storytelling canvas, crafted using pristine mountain herbs, rare stone-ground masalas, and luxury cooking techniques.
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 pb-6 border-b border-white/5">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar pb-3 md:pb-0 scroll-smooth w-full md:w-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? 'bg-gold-gradient text-luxury-black font-semibold shadow-lg shadow-gold-500/15'
                    : 'bg-luxury-gray text-gray-400 hover:text-white border border-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Interactive Filters (Veg Only, Specials) */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={() => setFilterVegOnly(!filterVegOnly)}
              className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                filterVegOnly
                  ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/40'
                  : 'bg-luxury-gray text-gray-400 border border-white/5'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${filterVegOnly ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
              Vegetarian Only
            </button>

            <button
              onClick={() => setFilterSpecials(!filterSpecials)}
              className={`px-4 py-2 rounded-full text-xs font-sans tracking-wide flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                filterSpecials
                  ? 'bg-gold-500/10 text-gold-300 border border-gold-500/40'
                  : 'bg-luxury-gray text-gray-400 border border-white/5'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${filterSpecials ? 'fill-gold-300 text-gold-300 animate-pulse' : 'text-gray-400'}`} />
              Chef Specials
            </button>
          </div>
        </div>

        {/* Dynamic Food Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="glassmorphism rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-gold-300/30 transition-all duration-300"
              >
                {/* Food Image Container */}
                <div className="relative aspect-video overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {/* Image Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badges (Dietary / Chef Specials) */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {item.isChefSpecial && (
                      <span className="px-3 py-1 rounded-full bg-gold-gradient text-luxury-black font-mono text-[9px] uppercase tracking-wider font-semibold shadow-md shadow-gold-500/15">
                        Chef's Masterpiece
                      </span>
                    )}
                  </div>

                  {/* Preparation Time Bottom Badge */}
                  {item.preparationTime && (
                    <div className="absolute bottom-3 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 border border-white/10 text-gray-300 font-mono text-[10px]">
                      <Clock className="w-3.5 h-3.5 text-gold-300" />
                      {item.preparationTime}
                    </div>
                  )}

                  {/* Veg / Spicy Indicators */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {item.isVegetarian && (
                      <div className="w-6 h-6 rounded-md bg-black/60 border border-white/10 flex items-center justify-center" title="Vegetarian">
                        <div className="w-3 h-3 bg-emerald-500 rounded-sm border border-white/20 flex items-center justify-center">
                          <div className="w-1 h-1 bg-emerald-100 rounded-full" />
                        </div>
                      </div>
                    )}
                    {item.isSpicy && (
                      <div className="w-6 h-6 rounded-md bg-black/60 border border-white/10 flex items-center justify-center" title="Spicy">
                        <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Context Body */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <h3 className="font-sans text-lg font-semibold text-white tracking-tight group-hover:text-gold-200 transition-colors duration-300">
                        {item.name}
                      </h3>
                      <span className="font-mono text-lg font-medium text-gold-300 shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="text-gray-400 text-xs leading-relaxed font-sans mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Luxury Footer Card Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                      The Rustic Spoon • Indore
                    </span>
                    <button
                      onClick={() => alert(`"${item.name}" is a portfolio demo. Real order checkout systems can be fully integrated for commercial use!`)}
                      className="px-3.5 py-1.5 bg-luxury-gray text-gold-300 hover:bg-gold-gradient hover:text-luxury-black rounded-lg text-xs font-medium tracking-wide flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      Add to Table
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State when filters produce no items */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-luxury-charcoal/40 rounded-2xl border border-white/5 mt-8"
          >
            <p className="text-gray-400 text-sm font-sans">No culinary masterworks found matching the selected filters.</p>
            <button
              onClick={() => {
                setFilterVegOnly(false);
                setFilterSpecials(false);
              }}
              className="text-gold-300 text-xs mt-3 underline hover:text-gold-100 font-mono uppercase tracking-wider block mx-auto cursor-pointer"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
