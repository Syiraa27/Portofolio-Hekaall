import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

const slideVariants = {
  enter: (dir) => ({
    x: dir === 0 ? 0 : dir > 0 ? 72 : -72,
    opacity: 0,
    scale: 0.96
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 30, mass: 0.72 },
      opacity: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      scale: { duration: 0.26, ease: [0.16, 1, 0.3, 1] }
    }
  },
  exit: (dir) => ({
    x: dir === 0 ? 0 : dir > 0 ? -72 : 72,
    opacity: 0,
    scale: 0.96,
    transition: {
      x: { duration: 0.2, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.16 }
    }
  })
};

export default function EditorialLightbox({
  items = [],
  index = null,
  direction = 0,
  lang = 'id',
  onClose,
  onStep,
  onJump
}) {
  const touchRef = useRef({ x: 0, y: 0 });
  const isOpen = index !== null && items[index];
  const activeItem = isOpen ? items[index] : null;
  const total = items.length;

  useEffect(() => {
    if (!isOpen) return;
    document.body.classList.add('elb-open');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight' && total > 1) {
        onStep(1);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        onStep(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.classList.remove('elb-open');
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [isOpen, total, onClose, onStep]);

  const padNum = (n) => String(n).padStart(2, '0');

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          className="elb-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label || 'Fullscreen gallery view'}
        >
          {/* Floating Minimal Top-Right Controls */}
          <div className="elb-top-float" onClick={(e) => e.stopPropagation()}>
            {activeItem.fullPdf && (
              <a
                className="elb-pdf-pill"
                href={activeItem.fullPdf}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{lang === 'id' ? 'PDF Penuh' : 'Full PDF'}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <button
              type="button"
              className="elb-close-btn"
              onClick={onClose}
              aria-label={lang === 'id' ? 'Tutup tampilan penuh' : 'Close fullscreen'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>

          {/* Desktop Subtle Edge Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                className="elb-edge-btn is-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  onStep(-1);
                }}
                aria-label={lang === 'id' ? 'Gambar sebelumnya' : 'Previous image'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="elb-edge-btn is-next"
                onClick={(e) => {
                  e.stopPropagation();
                  onStep(1);
                }}
                aria-label={lang === 'id' ? 'Gambar berikutnya' : 'Next image'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}

          {/* Edge-to-Edge Smooth Spring Image Stage */}
          <div
            className="elb-stage"
            onTouchStart={(e) => {
              if (!e.changedTouches[0]) return;
              touchRef.current = {
                x: e.changedTouches[0].clientX,
                y: e.changedTouches[0].clientY
              };
            }}
            onTouchEnd={(e) => {
              if (!touchRef.current.x || !e.changedTouches[0]) return;
              const dx = e.changedTouches[0].clientX - touchRef.current.x;
              const dy = e.changedTouches[0].clientY - touchRef.current.y;
              touchRef.current = { x: 0, y: 0 };
              if (total > 1 && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
                onStep(dx < 0 ? 1 : -1);
              } else if (dy > 95 && Math.abs(dy) > Math.abs(dx) * 1.4) {
                onClose();
              }
            }}
          >
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.img
                key={`${index}-${activeItem.src}`}
                src={activeItem.src}
                alt={activeItem.alt || activeItem.label || ''}
                className="elb-img"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                draggable={false}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
          </div>

          {/* Minimal Floating Bottom Caption + Subtle Dots */}
          <div className="elb-bottom-float" onClick={(e) => e.stopPropagation()}>
            <div className="elb-caption-pill">
              <span className="elb-count">
                {padNum(index + 1)} / {padNum(total)}
              </span>
              {activeItem.label && (
                <>
                  <span className="elb-sep" aria-hidden="true">·</span>
                  <span className="elb-title">{activeItem.label}</span>
                </>
              )}
            </div>

            {total > 1 && total <= 12 && (
              <div className="elb-dots" role="tablist" aria-label="Image indicators">
                {items.map((item, i) => (
                  <button
                    key={item.src + i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`${i + 1} / ${total}`}
                    className={`elb-dot${i === index ? ' is-active' : ''}`}
                    onClick={() => onJump && onJump(i)}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
