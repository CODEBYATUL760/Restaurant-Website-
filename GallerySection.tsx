import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Award, Users, Sparkles, Zap, ShieldAlert, Wifi, CalendarCheck, UtensilsCrossed } from 'lucide-react';

interface FeatureCard {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export default function WhyChooseUs() {
  const features: FeatureCard[] = [
    {
      title: 'Fresh Ingredients',
      description: 'Handpicked daily organic produce, farm-to-table greens, and high-quality cold-pressed oils.',
      icon: Leaf,
    },
    {
      title: 'Experienced Chefs',
      description: 'Master artisans with 15+ years training in luxury hotels and Michelin-starred kitchens.',
      icon: UtensilsCrossed,
    },
    {
      title: 'Family Friendly',
      description: 'Comfortable family seating arrangements, custom kids’ menus, and deep privacy spaces.',
      icon: Users,
    },
    {
      title: 'Luxury Dining',
      description: 'Atmospheric low lighting, gold-trimmed glassmorphism decor, and vintage dark acoustics.',
      icon: Sparkles,
    },
    {
      title: 'Fast Service',
      description: 'A smooth dining workflow ensuring your warm, fresh appetizers are served within 12-15 minutes.',
      icon: Zap,
    },
    {
      title: 'Affordable Prices',
      description: 'Michelin-level flavor curation and premium ambience made accessible at honest luxury prices.',
      icon: ShieldAlert,
    },
    {
      title: 'Free Wi-Fi',
      description: 'High-speed gigabit Wi-Fi networks seamlessly cover both our indoor lounges and patio decks.',
      icon: Wifi,
    },
    {
      title: 'Online Reservation',
      description: 'Instantly lock down your favorite VIP booth in less than 60 seconds with live confirmations.',
      icon: CalendarCheck,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="why-choose-us" className="py-24 sm:py-32 bg-luxury-charcoal relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-gold-400 mb-3 block">Why Choose Us</span>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight leading-tight">
            Crafting the Absolute <br />
            <span className="text-gold-gradient italic font-normal">Pinnacle of Dining</span>
          </h2>
          <div className="w-24 h-[1px] bg-gold-400/40 mx-auto mt-6" />
        </div>

        {/* Features Interactive Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                key={i}
                className="glassmorphism p-8 rounded-2xl relative overflow-hidden group hover:border-gold-300/30 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Micro-glow background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 via-gold-400/0 to-gold-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  {/* Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl bg-luxury-gray border border-white/5 flex items-center justify-center mb-6 group-hover:bg-gold-500/10 group-hover:border-gold-400/30 transition-all duration-300">
                    <Icon className="w-6 h-6 text-gold-300 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="font-sans text-lg font-semibold text-white tracking-tight mb-3 group-hover:text-gold-200 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Subtle corner golden micro-arrow */}
                <div className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-gold-400/30 group-hover:bg-gold-300 group-hover:scale-150 transition-all duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
