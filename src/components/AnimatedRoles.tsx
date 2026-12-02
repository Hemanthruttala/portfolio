import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import siteConfig from '../config/site';

export default function AnimatedRoles() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const roles = siteConfig.roles;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="h-8 sm:h-10 relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center lg:justify-start text-lg sm:text-xl font-semibold bg-gradient-to-r from-royal-blue via-electric-blue to-electric-violet dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 gradient-text"
          aria-live="polite"
          aria-atomic="true"
        >
          {roles[currentIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
