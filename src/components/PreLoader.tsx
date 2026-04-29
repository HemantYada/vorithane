'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PreLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [showLine, setShowLine] = useState(false);
  const [letters, setLetters] = useState<string[]>([]);

  useEffect(() => {
    const preloaderShown = sessionStorage.getItem('vorithane_preloader_shown');
    
    if (preloaderShown) {
      setIsLoading(false);
      return;
    }

    const brandName = 'VORITHANE';
    
    // Reveal letters one by one
    brandName.split('').forEach((letter, index) => {
      setTimeout(() => {
        setLetters((prev) => [...prev, letter]);
        
        // After last letter, show the gold line
        if (index === brandName.length - 1) {
          setTimeout(() => setShowLine(true), 300);
          
          // Fade out preloader
          setTimeout(() => {
            setIsLoading(false);
            sessionStorage.setItem('vorithane_preloader_shown', 'true');
          }, 800);
        }
      }, index * 100);
    });
  }, []);

  if (!isLoading) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-deep"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <div className="relative">
          {/* Brand Name */}
          <div className="flex">
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                className="font-display text-cream text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.35em]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Gold Line */}
          <motion.div
            className="absolute -bottom-4 left-0 h-[1px] bg-gold"
            initial={{ width: 0 }}
            animate={showLine ? { width: '200px' } : {}}
            transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.3 }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
