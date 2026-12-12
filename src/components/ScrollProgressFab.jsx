import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressFab({ lang }) {
  const [shown, setShown] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setShown((window.scrollY || 0) > 320);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {shown && (
        <motion.button
          type="button"
          className="scroll-fab"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.72, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 18 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          aria-label={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
        >
          <svg className="scroll-fab-svg" viewBox="0 0 48 48" aria-hidden="true">
            <circle className="scroll-fab-track" cx="24" cy="24" r="20" />
            <motion.circle
              className="scroll-fab-ring"
              cx="24"
              cy="24"
              r="20"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <span className="scroll-fab-arrow" aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
