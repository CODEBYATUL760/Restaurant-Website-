import { useState } from 'react';
import { motion } from 'motion/react';
import { Tag, Copy, Check, Gift } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data';

export default function SpecialOffers() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2000);
  };

  return (
    <section id="offers" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Exclusive Indulgences</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Special <span className="text-gold-gradient italic font-normal">Spoon Offers</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-400/40 mx-auto mt-6" />
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={offer.id}
              className="glassmorphism rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-gold-300/30 transition-all duration-300"
            >
              {/* Image & Ribbon Banner */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />

                {/* Offer Ribbon/Badge */}
                <div className="absolute top-4 left-4 bg-gold-gradient text-luxury-black px-4 py-1.5 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest shadow-md shadow-gold-500/15 flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" />
                  {offer.badge}
                </div>
              </div>

              {/* Offer Body Context */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div className="mb-8">
                  <h3 className="font-sans text-xl font-bold text-white tracking-tight mb-3 group-hover:text-gold-200 transition-colors duration-300">
                    {offer.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-sans">
                    {offer.description}
                  </p>
                </div>

                {/* Promo Code Copy Action Box */}
                <div className="bg-luxury-gray rounded-xl p-4 border border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono mb-0.5">Promo Code</span>
                    <span className="text-sm font-mono text-gold-300 font-medium tracking-widest">{offer.code}</span>
                  </div>

                  <button
                    onClick={() => handleCopyCode(offer.code)}
                    className={`p-2 rounded-lg transition-all duration-300 flex items-center justify-center cursor-pointer ${
                      copiedCode === offer.code
                        ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                        : 'bg-white/5 text-gray-300 hover:bg-gold-500/10 hover:text-gold-200 border border-white/5'
                    }`}
                    title="Copy Promo Code"
                  >
                    {copiedCode === offer.code ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
