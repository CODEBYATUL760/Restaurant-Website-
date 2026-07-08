import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Utensils, CalendarDays, PhoneCall } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'Chefs', href: '#chefs' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        id="main-navigation"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'glassmorphism py-4 shadow-lg shadow-black/30'
            : 'bg-gradient-to-b from-black/80 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Logo Brand Frame */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center p-0.5 shadow-md shadow-gold-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-luxury-black rounded-full flex items-center justify-center">
                <Utensils className="w-5 h-5 text-gold-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-gold-200 group-hover:text-gold-100 transition-colors duration-300">
                THE RUSTIC SPOON
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-sans">
                Est. 2022 • Indore
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-xs uppercase tracking-widest text-gray-300 hover:text-gold-300 transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-300 hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Accent Gold Action Button */}
            <button
              onClick={onReserveClick}
              className="px-5 py-2.5 bg-gold-gradient rounded-full text-xs font-semibold uppercase tracking-widest text-luxury-black hover:scale-105 hover:shadow-lg hover:shadow-gold-500/20 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              Reserve A Table
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              onClick={onReserveClick}
              className="p-2 bg-gold-gradient text-luxury-black rounded-full shadow-md shadow-gold-500/25 active:scale-90 transition-transform duration-200 cursor-pointer"
              title="Reserve Table"
            >
              <CalendarDays className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gold-300 hover:text-gold-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Slide Down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-x-0 top-[72px] bg-luxury-charcoal/95 backdrop-blur-2xl border-b border-gold-400/15 z-30 lg:hidden py-8 shadow-2xl shadow-black"
          >
            <div className="flex flex-col px-8 gap-5">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-sm uppercase tracking-widest text-gray-300 hover:text-gold-300 border-b border-luxury-gray/40 py-2.5 transition-colors duration-300"
                >
                  {link.name}
                </motion.a>
              ))}

              <div className="flex flex-col gap-3 mt-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onReserveClick();
                  }}
                  className="w-full py-3 bg-gold-gradient text-center text-luxury-black text-xs font-semibold uppercase tracking-widest rounded-full shadow-lg shadow-gold-500/10"
                >
                  Reserve A Table
                </button>
                <a
                  href="tel:+919876543210"
                  className="w-full py-3 bg-luxury-gray text-center text-gold-300 text-xs font-semibold uppercase tracking-widest rounded-full flex items-center justify-center gap-2 border border-gold-300/15"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Host (+91 98765 43210)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
