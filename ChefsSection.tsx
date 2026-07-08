import { motion } from 'motion/react';
import { Star, Award, History } from 'lucide-react';
import { ABOUT_IMAGE } from '../data';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative Light Gradients */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual Presentation Collage */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Ambient Backing Board */}
            <div className="absolute -inset-4 rounded-3xl bg-gold-500/5 border border-gold-300/10 pointer-events-none" />

            <div className="relative aspect-video lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black group">
              <img
                src={ABOUT_IMAGE}
                alt="The Rustic Spoon Fine Dining Atmosphere"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Float Card Inside Image */}
              <div className="absolute bottom-6 left-6 right-6 glassmorphism p-5 rounded-xl border border-white/10">
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-gold-300 block mb-1">Authentic Philosophy</span>
                <p className="font-display text-lg text-white font-medium italic">"Gastronomy is the art of using food to create happiness."</p>
              </div>
            </div>

            {/* Corner Decorative Accent */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-gold-400/20 rounded-tr-3xl hidden md:block" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-gold-400/20 rounded-bl-3xl hidden md:block" />
          </motion.div>

          {/* Descriptive Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Our Heritage & Story</span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight mb-8">
              A Symphony of <span className="text-gold-gradient italic font-normal">Authentic Taste</span> & Warmth
            </h2>

            <p className="text-gray-300 font-sans leading-relaxed text-base mb-6">
              Welcome to <strong className="text-gold-200">The Rustic Spoon</strong>, where culinary artistry merges with a cozy, sophisticated dining experience. Founded in 2022, we have made it our mission to curate memorable feasts that warm the soul and spark joy in every bite.
            </p>

            <p className="text-gray-400 font-sans leading-relaxed text-sm mb-10">
              Our master chefs combine organic, garden-fresh ingredients with generations-old secret recipes from North Indian tandoors, traditional Tuscan pasta tables, and high-heat Asian woks. Whether you are seeking a joyous family dinner, a sweet reunion with old friends, or celebrating a grand milestone, we pledge absolute culinary perfection and flawless hospitality.
            </p>

            {/* Micro Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/5">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-luxury-gray border border-gold-400/15 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-gold-300" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white tracking-tight mb-1">Culinary Honors</h4>
                  <p className="text-xs text-gray-400 leading-normal">Celebrated as Indore’s supreme premium food destination.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-luxury-gray border border-gold-400/15 flex items-center justify-center shrink-0">
                  <History className="w-6 h-6 text-gold-300" />
                </div>
                <div>
                  <h4 className="font-sans text-sm font-semibold text-white tracking-tight mb-1">Established 2022</h4>
                  <p className="text-xs text-gray-400 leading-normal">Carving a legacy of fine cuisine and heartfelt memories.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
