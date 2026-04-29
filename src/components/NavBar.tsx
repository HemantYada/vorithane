'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';

export default function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItems = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/shop', label: 'Collections' },
    { href: '/mens-wear', label: 'Men' },
    { href: '/womens-wear', label: 'Women' },
    { href: '/about-us', label: 'About' },
    { href: '/the-vorithane-minute', label: 'Journal' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-[0.8s] ease-in-out ${
          isScrolled ? 'bg-forest-deep/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-50">
              <span className="font-display text-cream text-xl md:text-2xl tracking-[0.35em] uppercase">
                Vorithane
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream/80 text-xs tracking-[0.2em] uppercase hover:text-gold transition-colors duration-[0.4s]"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center space-x-8">
              {/* Cart */}
              <Link href="/cart" className="relative group cursor-pointer">
                <span className="text-gold text-xs tracking-[0.2em] uppercase">
                  Bag
                </span>
                <span className="text-gold text-xs ml-1">
                  ({String(totalItems).padStart(2, '0')})
                </span>
              </Link>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden relative z-50 cursor-pointer"
                aria-label="Toggle menu"
              >
                <div className="w-8 h-4 flex flex-col justify-between">
                  <motion.span
                    className="block w-full h-[1px] bg-cream origin-center"
                    animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : {}}
                  />
                  <motion.span
                    className="block w-full h-[1px] bg-cream origin-center"
                    animate={isMobileMenuOpen ? { opacity: 0 } : {}}
                  />
                  <motion.span
                    className="block w-full h-[1px] bg-cream origin-center"
                    animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : {}}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-forest-deep lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            <div className="flex flex-col items-center justify-center h-full space-y-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display text-cream text-3xl italic hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
