import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 bg-luxury-black relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Guest Queries</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Frequently <span className="text-gold-gradient italic font-normal">Asked Questions</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-400/40 mx-auto mt-6" />
        </div>

        {/* FAQs Accordion Block */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="glassmorphism rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:border-gold-300/15"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-gold-400 shrink-0" />
                    <span className="font-sans text-sm sm:text-base font-semibold text-white tracking-tight hover:text-gold-200 transition-colors">
                      {faq.question}
                    </span>
                  </div>

                  <div className={`w-8 h-8 rounded-full bg-luxury-gray border border-white/5 flex items-center justify-center shrink-0 text-gold-300 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5">
                        <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed pl-8">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
