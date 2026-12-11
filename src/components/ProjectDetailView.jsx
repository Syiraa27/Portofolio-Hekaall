import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';

const SUITE_KEYS = ['spatial', 'workspace', 'hub', 'reels'];

export default function ProjectDetailView({ projectKey, lang, onSelectProject, onBack }) {
  const suite = SHOWCASES[projectKey];
  const [index, setIndex] = useState(suite ? suite.defaultIndex : 0);
  const [videoStatus, setVideoStatus] = useState('');
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const videoRef = useRef(null);
  const thumbsRef = useRef(null);
  const canvasRef = useRef(null);
  const touchRef = useRef({ x: 0, y: 0 });
  const lbTouchRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!suite) return;
    setIndex(suite.defaultIndex || 0);
    setLightboxOpen(false);
    setZoomed(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [projectKey, suite]);

  // Horizontal-only centering on active thumbnail strip
  useEffect(() => {
    const container = thumbsRef.current;
    if (!container) return;
    const activeBtn = container.children[index];
    if (activeBtn) {
      const targetLeft = activeBtn.offsetLeft - (container.clientWidth - activeBtn.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [index, projectKey]);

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

  useEffect(() => {
    if (!suite) return;
    const len = suite.items.length;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
          setZoomed(false);
        } else {
          onBack();
        }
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
  }, [suite, lightboxOpen, index, onBack]);

  if (!suite) return null;

  const item = suite.items[index] || suite.items[0];
  const isPortrait = suite.portrait;
  const imageCount = suite.items.filter((e) => e.type === 'image').length;
  const currentPos = SUITE_KEYS.indexOf(projectKey);
  const nextSuiteKey = SUITE_KEYS[(currentPos + 1) % SUITE_KEYS.length];
  const nextSuite = SHOWCASES[nextSuiteKey];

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
    setZoomed(false);
    setLightboxOpen(true);
  };

  return (
    <motion.div
      className="project-page-view"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Dedicated Project Page Sub-Header + Tab Switcher */}
      <div className="project-subbar">
        <div className="wrap project-subbar-inner">
          <button type="button" className="back-pill-btn" onClick={onBack}>
            <span>←</span>
            <span>{lang === 'id' ? 'Kembali ke Karya' : 'All Projects'}</span>
          </button>

          <div className="project-switch-tabs" role="tablist" aria-label="Switch project tab">
            {SUITE_KEYS.map((key, idx) => {
              const s = SHOWCASES[key];
              const isAct = key === projectKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  className={`proj-tab-pill${isAct ? ' is-active' : ''}`}
                  onClick={() => onSelectProject(key)}
                >
                  <span>0{idx + 1}</span>
                  <span>
                    {key === 'spatial'
                      ? '3D'
                      : key === 'workspace'
                        ? 'Workspace'
                        : key === 'hub'
                          ? 'Hub'
                          : 'Reels'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrap project-page-body">
        <header className="project-page-header">
          <div className="project-page-meta">
            <span className={`work-cat-badge is-${suite.accent}`}>
              {lang === 'id' ? suite.categoryId : suite.category}
            </span>
            <span className="mono-label">{suite.kicker}</span>
            <span className="mono-label">{suite.countLabel[lang]}</span>
          </div>
          <h1 className="project-page-title">{suite.title[lang]}</h1>
          <p className="project-page-lead">{suite.modalDesc[lang]}</p>
        </header>

        <div className="project-page-grid">
          <div className="project-viewer-pane">
            <div
              className={`viewer-stage project-stage-lg${isPortrait ? ' is-portrait-stage' : ''}`}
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
                <img key={item.src} src={item.src} alt={item.alt} onClick={handleExpandAction} />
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
                ‹
              </button>
              <div className="viewer-caption">
                <strong>{item.label}</strong>
                <span>{index + 1} / {suite.items.length}</span>
              </div>
              <button type="button" className="stepper-icon-btn" onClick={() => stepItem(1)} aria-label="Next item">
                ›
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

          <aside className="project-spec-pane">
            <span className="mono-label">
              {lang === 'id' ? '( ringkasan & cakupan )' : '( scope & highlights )'}
            </span>
            <ul className="showcase-brief-list">
              {suite.highlights[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <button
              type="button"
              className="next-project-card"
              onClick={() => onSelectProject(nextSuiteKey)}
            >
              <span className="mono-label">
                {lang === 'id' ? 'PROYEK BERIKUTNYA →' : 'NEXT PROJECT →'}
              </span>
              <strong>{nextSuite.title[lang]}</strong>
              <small>{nextSuite.countLabel[lang]}</small>
            </button>
          </aside>
        </div>
      </div>

      {/* Fullscreen Detail Lightbox + 2x Zoom */}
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
                <button
                  type="button"
                  className="lb-close-btn"
                  onClick={() => {
                    setLightboxOpen(false);
                    setZoomed(false);
                  }}
                  aria-label="Close fullscreen"
                >
                  ×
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
    </motion.div>
  );
}
