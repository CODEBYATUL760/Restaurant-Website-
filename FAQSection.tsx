import { motion } from 'motion/react';
import { Award, Sparkles, Utensils } from 'lucide-react';
import { CHEFS } from '../data';

export default function ChefsSection() {
  return (
    <section id="chefs" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">The Masters of Spice</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Meet Our <span className="text-gold-gradient italic font-normal">Expert Chefs</span>
          </h2>
          <p className="text-gray-400 text-sm mt-4 font-sans leading-relaxed">
            Our kitchen is led by award-winning visionaries who combine deep historical flavor traditions with revolutionary modern kitchen methods.
          </p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CHEFS.map((chef, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={chef.id}
              className="glassmorphism rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-gold-300/30 transition-all duration-300"
            >
              {/* Portrait container with custom hover zoom and info overlay */}
              <div className="relative aspect-[3/4] overflow-hidden bg-luxury-gray">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Visual shade scrims */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-black/30 to-transparent" />

                {/* Hover overlay content (Signature dish info) */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-luxury-black via-luxury-black/95 to-luxury-black/90 border-t border-gold-400/10 flex flex-col justify-end">
                  <div className="flex items-center gap-1.5 mb-2 text-gold-300">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] uppercase font-mono tracking-widest font-semibold">Signature Masterpiece</span>
                  </div>
                  <p className="text-sm font-display italic text-white mb-4">
                    "{chef.signatureDish}"
                  </p>
                  <div className="flex items-center gap-2 text-gray-400 border-t border-white/5 pt-3 font-sans text-xs">
                    <Award className="w-4 h-4 text-gold-400" />
                    <span>{chef.experience}</span>
                  </div>
                </div>
              </div>

              {/* Chef credentials */}
              <div className="p-6">
                <span className="font-mono text-[9px] uppercase tracking-widest text-gold-400 block mb-1">
                  {chef.role}
                </span>
                <h3 className="font-sans text-lg font-semibold text-white tracking-tight group-hover:text-gold-200 transition-colors duration-300 mb-2">
                  {chef.name}
                </h3>
                <p className="font-sans text-[11px] text-gray-400 leading-normal">
                  {chef.specialty}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
