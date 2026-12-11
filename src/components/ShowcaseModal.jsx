import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';

export default function ShowcaseModal({ showcaseKey, initialIndex, lang, onClose }) {
  const suite = showcaseKey ? SHOWCASES[showcaseKey] : null;
  const [index, setIndex] = useState(initialIndex || 0);
  const [videoStatus, setVideoStatus] = useState('');
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const videoRef = useRef(null);
  const thumbsRef = useRef(null);
  const canvasRef = useRef(null);
  const touchRef = useRef({ x: 0, y: 0 });
  const lbTouchRef = useRef({ x: 0, y: 0 });
  const pushedModalRef = useRef(false);
  const pushedLbRef = useRef(false);

  useEffect(() => {
    setIndex(initialIndex || 0);
    setLightboxOpen(false);
    setZoomed(false);
  }, [showcaseKey, initialIndex]);

  // Body scroll lock + Android hardware Back button history stack
  useEffect(() => {
    if (!suite) return;
    document.body.classList.add('modal-open');

    if (window.history && window.history.pushState) {
      window.history.pushState({ modal: 'showcase' }, '');
      pushedModalRef.current = true;
    }

    const onPopState = () => {
      if (pushedLbRef.current) {
        pushedLbRef.current = false;
        setLightboxOpen(false);
        setZoomed(false);
        return;
      }
      pushedModalRef.current = false;
      onClose();
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('popstate', onPopState);
    };
  }, [suite, onClose]);

  const requestCloseModal = () => {
    if (pushedModalRef.current && window.history && window.history.state && window.history.state.modal === 'showcase') {
      pushedModalRef.current = false;
      window.history.back();
    } else {
      pushedModalRef.current = false;
      onClose();
    }
  };

  const openLightbox = () => {
    const item = suite && suite.items[index];
    if (!item || item.type !== 'image') return;
    setZoomed(false);
    setLightboxOpen(true);
    if (window.history && window.history.pushState) {
      window.history.pushState({ modal: 'lightbox' }, '');
      pushedLbRef.current = true;
    }
  };

  const closeLightbox = () => {
    if (pushedLbRef.current && window.history && window.history.state && window.history.state.modal === 'lightbox') {
      window.history.back();
      return;
    }
    pushedLbRef.current = false;
    setLightboxOpen(false);
    setZoomed(false);
  };

  // Horizontal-only centering on active filmstrip thumbnail (never scrolls page vertically)
  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const activeBtn = container.children[index];
    if (activeBtn) {
      const targetLeft = activeBtn.offsetLeft - (container.clientWidth - activeBtn.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [index, suite]);

  // Center scroll when 2x detail zoom is toggled
  useEffect(() => {
    if (zoomed && canvasRef.current) {
      requestAnimationFrame(() => {
        const el = canvasRef.current;
        if (!el) return;
        el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
        el.scrollTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 4);
      });
    }
  }, [zoomed]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!suite) return;
    const len = suite.items.length;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) closeLightbox();
        else requestCloseModal();
      } else if (e.key === 'ArrowRight') {
        if (lightboxOpen) stepLightbox(1);
        else setIndex((i) => (i + 1) % len);
      } else if (e.key === 'ArrowLeft') {
        if (lightboxOpen) stepLightbox(-1);
        else setIndex((i) => (i - 1 + len) % len);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [suite, lightboxOpen, index]);

  if (!suite) return null;

  const item = suite.items[index] || suite.items[0];
  const isPortrait = suite.portrait;
  const imageCount = suite.items.filter((entry) => entry.type === 'image').length;

  const stepItem = (dir) => {
    const len = suite.items.length;
    setIndex((prev) => (prev + dir + len) % len);
  };

  const stepLightbox = (dir) => {
    const len = suite.items.length;
    for (let s = 1; s <= len; s += 1) {
      const next = (index + dir * s + len * 2) % len;
      if (suite.items[next].type === 'image') {
        setIndex(next);
        setZoomed(false);
        return;
      }
    }
  };

  const handleExpandAction = () => {
    if (item.type === 'video' && videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen().catch(() => {});
      } else if (videoRef.current.webkitEnterFullscreen) {
        videoRef.current.webkitEnterFullscreen();
      }
      return;
    }
    openLightbox();
  };

  return (
    <>
      <AnimatePresence>
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={requestCloseModal}
        >
          <motion.div
            className="modal-panel modal-panel-wide"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="showcase-modal-title"
          >
            <div className="modal-sticky-head">
              <div className="modal-title-wrap">
                <span className="mono-label">{suite.kicker}</span>
                <h2 id="showcase-modal-title">{suite.title[lang]}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={requestCloseModal}
                aria-label="Close showcase"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="showcase-modal-grid">
              <div className="showcase-viewer-col">
                <div
                  className={`viewer-stage${isPortrait ? ' is-portrait-stage' : ''}`}
                  onTouchStart={(e) => {
                    if (e.target.closest('video, button') || !e.changedTouches[0]) {
                      touchRef.current.x = 0;
                      return;
                    }
                    touchRef.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
                  }}
                  onTouchEnd={(e) => {
                    if (!touchRef.current.x || !e.changedTouches[0]) return;
                    const dx = e.changedTouches[0].clientX - touchRef.current.x;
                    const dy = e.changedTouches[0].clientY - touchRef.current.y;
                    touchRef.current.x = 0;
                    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                      stepItem(dx < 0 ? 1 : -1);
                    }
                  }}
                >
                  {item.type === 'video' ? (
                    <video
                      key={item.src}
                      ref={videoRef}
                      src={item.src}
                      poster={item.poster || ''}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label={item.alt}
                      onLoadStart={() => setVideoStatus('Loading video...')}
                      onCanPlay={() => setVideoStatus('')}
                      onPlaying={() => {
                        setVideoStatus('');
                        setVideoPlaying(true);
                      }}
                      onPause={() => setVideoPlaying(false)}
                      onError={() => setVideoStatus('Stream error: open MP4 link below')}
                    />
                  ) : (
                    <img
                      key={item.src}
                      src={item.src}
                      alt={item.alt}
                      onClick={openLightbox}
                    />
                  )}

                  {item.type === 'video' && videoStatus && (
                    <div className="viewer-status-pill">{videoStatus}</div>
                  )}

                  <button
                    type="button"
                    className="viewer-full-btn"
                    onClick={handleExpandAction}
                    aria-label="Open fullscreen detail"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" y1="3" x2="14" y2="10" />
                      <line x1="3" y1="21" x2="10" y2="14" />
                    </svg>
                    <span>Full</span>
                  </button>
                </div>

                <div className="viewer-stepper-bar">
                  <button type="button" className="stepper-icon-btn" onClick={() => stepItem(-1)} aria-label="Previous item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>

                  <div className="viewer-caption">
                    <strong>{item.label}</strong>
                    <span>{index + 1} / {suite.items.length}</span>
                  </div>

                  <button type="button" className="stepper-icon-btn" onClick={() => stepItem(1)} aria-label="Next item">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>

                {item.type === 'video' && (
                  <div className="viewer-video-bar">
                    <button
                      type="button"
                      className="quick-chip is-active"
                      onClick={() => {
                        const v = videoRef.current;
                        if (!v) return;
                        if (v.paused) v.play().catch(() => {});
                        else v.pause();
                      }}
                    >
                      {videoPlaying ? 'Pause Video' : 'Play Video'}
                    </button>
                    <a className="quick-chip link-chip" href={item.src} target="_blank" rel="noopener noreferrer">
                      Open MP4 File ↗
                    </a>
                  </div>
                )}

                <div
                  ref={thumbsRef}
                  className={`viewer-filmstrip${isPortrait ? ' is-portrait-strip' : ''}`}
                  role="group"
                  aria-label="Select item in showcase"
                >
                  {suite.items.map((entry, idx) => (
                    <button
                      key={entry.src}
                      type="button"
                      className={`filmstrip-thumb${idx === index ? ' is-active' : ''}`}
                      onClick={() => setIndex(idx)}
                      aria-label={`${entry.label} (${idx + 1} of ${suite.items.length})`}
                      aria-pressed={idx === index}
                    >
                      <img src={entry.type === 'video' ? entry.poster : entry.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>

              <aside className="showcase-brief-col" aria-label="Project summary">
                <p className="showcase-brief-desc">{suite.modalDesc[lang]}</p>
                <ul className="showcase-brief-list">
                  {suite.highlights[lang].map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Nested Full-Screen Image Detail Lightbox + 2x Zoom */}
      <AnimatePresence>
        {lightboxOpen && item.type === 'image' && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen detail view"
          >
            <div className="lightbox-top">
              <div className="lightbox-meta">
                <strong>{item.label}</strong>
                <span>{index + 1} / {suite.items.length}</span>
              </div>
              <div className="lightbox-actions">
                <button
                  type="button"
                  className={`lb-pill${zoomed ? ' is-active' : ''}`}
                  aria-pressed={zoomed}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? 'Fit 1x' : 'Zoom 2x'}
                </button>
                <a className="lb-pill link-chip" href={item.src} target="_blank" rel="noopener noreferrer">
                  Original
                </a>
                <button type="button" className="lb-close-btn" onClick={closeLightbox} aria-label="Close fullscreen">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            <div
              ref={canvasRef}
              className={`lightbox-stage${zoomed ? ' is-zoomed' : ''}`}
              onTouchStart={(e) => {
                if (zoomed || !e.changedTouches[0]) {
                  lbTouchRef.current.x = 0;
                  return;
                }
                lbTouchRef.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
              }}
              onTouchEnd={(e) => {
                if (zoomed || !lbTouchRef.current.x || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - lbTouchRef.current.x;
                const dy = e.changedTouches[0].clientY - lbTouchRef.current.y;
                lbTouchRef.current.x = 0;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                  stepLightbox(dx < 0 ? 1 : -1);
                }
              }}
            >
              <img src={item.src} alt={item.alt} onClick={() => setZoomed((z) => !z)} />
            </div>

            <div className="lightbox-bottom">
              <button
                type="button"
                className="lb-step-btn"
                disabled={imageCount <= 1}
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
              >
                ‹
              </button>
              <span className="lb-hint">
                {lang === 'id'
                  ? 'Tap gambar atau tombol Zoom untuk melihat detail'
                  : 'Tap image or press Zoom to inspect details'}
              </span>
              <button
                type="button"
                className="lb-step-btn"
                disabled={imageCount <= 1}
                onClick={() => stepLightbox(1)}
                aria-label="Next image"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
