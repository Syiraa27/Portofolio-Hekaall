import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

/**
 * Editorial contextual cursor pill strictly for desktop fine-pointer devices.
 * Reads [data-cursor="..."] from hovered elements without causing mousemove re-renders.
 */
export default function ContextualCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-200);
  const rawY = useMotionValue(-200);
  const x = useSpring(rawX, { stiffness: 460, damping: 34, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 460, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let currentLabel = '';

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        if (currentLabel) {
          currentLabel = '';
          setLabel('');
        }
        return;
      }
      rawX.set(e.clientX + 14);
      rawY.set(e.clientY + 14);

      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null;
      const next = target ? target.getAttribute('data-cursor') || '' : '';
      if (next !== currentLabel) {
        currentLabel = next;
        setLabel(next);
      }
    };

    const onLeave = () => {
      if (currentLabel) {
        currentLabel = '';
        setLabel('');
      }
      setPressed(false);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('blur', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      className="ctx-cursor-shell"
      style={{ x, y }}
      aria-hidden="true"
    >
      <AnimatePresence>
        {label && (
          <motion.span
            key="ctx-pill"
            className="ctx-cursor-pill"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: pressed ? 0.9 : 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.45 }}
          >
            <span className="ctx-cursor-dot" />
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  );
}
