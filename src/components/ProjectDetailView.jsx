import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';
import {
  KineticChars,
  KineticWordStream,
  KineticRule,
  KineticMediaReveal,
  KineticSequenceItem,
  ParallaxImg,
  SmoothImg
} from './KineticText.jsx';
import BeforeAfterSlider from './BeforeAfterSlider.jsx';

const SUITE_KEYS = ['spatial', 'workspace', 'hub', 'explicator', 'reels'];

export default function ProjectDetailView({ projectKey, lang, onSelectProject, onBack }) {
  const suite = SHOWCASES[projectKey];
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const canvasRef = useRef(null);
  const lbTouchRef = useRef({ x: 0, y: 0 });

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [projectKey]);

  useEffect(() => {
    setActiveReelIdx(0);
    setLightboxIdx(null);
    setZoomed(false);
  }, [projectKey]);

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
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
          setZoomed(false);
        } else {
          onBack();
        }
      } else if (lightboxIdx !== null && e.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [suite, lightboxIdx, onBack]);

  if (!suite) return null;

  const isReels = suite.id === 'reels';
  const heroItem = suite.items[suite.defaultIndex] || suite.items[0];
  const imageItems = suite.items
    .map((entry, idx) => ({ ...entry, origIdx: idx }))
    .filter((entry) => entry.type === 'image');
  const videoItems = suite.items.filter((entry) => entry.type === 'video');
  const currentReel = videoItems[activeReelIdx] || videoItems[0];

  const currentPos = SUITE_KEYS.indexOf(projectKey);
  const nextSuiteKey = SUITE_KEYS[(currentPos + 1) % SUITE_KEYS.length];
  const nextSuite = SHOWCASES[nextSuiteKey];

  const openImageAt = (origIdx) => {
    const pos = imageItems.findIndex((entry) => entry.origIdx === origIdx);
    if (pos >= 0) {
      setZoomed(false);
      setLightboxIdx(pos);
    }
  };

  const stepLightbox = (dir) => {
    if (!imageItems.length || lightboxIdx === null) return;
    setLightboxIdx((prev) => (prev + dir + imageItems.length) % imageItems.length);
    setZoomed(false);
  };

  const activeLbItem = lightboxIdx !== null ? imageItems[lightboxIdx] : null;

  return (
    <motion.div
      className="case-study-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
    >
      {/* BAND 1: Warm Editorial Cream Case Study Header & Metadata Table */}
      <section className="cs-hero-band">
        <div className="wrap cs-narrow">
          <KineticSequenceItem immediate index={0} baseDelay={0.03} y={10} triggerKey={`cs-top-${suite.id}`} className="cs-top-row">
            <span className="cs-case-code">( Case Study {suite.caseNumber} )</span>
            <button type="button" className="cs-all-work-btn" onClick={onBack}>
              <span>←</span>
              <span>{lang === 'id' ? 'Semua Karya' : 'All Work'}</span>
            </button>
          </KineticSequenceItem>

          <h1 className="cs-mega-title">
            {suite.titleLines[lang].map((line, i) => (
              <KineticChars
                key={`cs-line-${suite.id}-${lang}-${i}`}
                as="span"
                immediate
                delay={0.08 + i * 0.22}
                stagger={0.042}
                text={line}
                triggerKey={`cs-t-${suite.id}-${lang}-${i}`}
              />
            ))}
          </h1>

          <KineticRule immediate delay={0.34} triggerKey={`cs-rule-${suite.id}`} />

          <KineticWordStream
            as="p"
            immediate
            delay={0.4}
            stagger={0.036}
            className="cs-tagline"
            triggerKey={`cs-tag-${suite.id}-${lang}`}
            text={suite.tagline[lang].prefix}
            italicText={suite.tagline[lang].italic}
          />

          <dl className="cs-meta-table">
            {[
              { dt: lang === 'id' ? 'Klien' : 'Client', dd: suite.meta.client },
              { dt: lang === 'id' ? 'Peran' : 'Role', dd: suite.meta.role[lang] },
              { dt: lang === 'id' ? 'Cakupan' : 'Deliverables', dd: suite.meta.deliverables[lang] },
              { dt: lang === 'id' ? 'Tahun' : 'Year', dd: suite.meta.year }
            ].map((row, rIdx) => (
              <KineticSequenceItem
                key={`${suite.id}-meta-${rIdx}`}
                immediate
                index={rIdx}
                baseDelay={0.54}
                stagger={0.085}
                y={14}
                triggerKey={`cs-meta-${suite.id}-${lang}-${rIdx}`}
                className="cs-meta-row"
              >
                <dt>{row.dt}</dt>
                <dd>{row.dd}</dd>
              </KineticSequenceItem>
            ))}
          </dl>

          {/* Framed Flagship Visual */}
          {isReels && currentReel ? (
            <KineticMediaReveal delay={0.14} triggerKey={`cs-vid-${suite.id}`} className="cs-hero-frame cs-video-frame">
              <video
                key={currentReel.src}
                src={currentReel.src}
                poster={currentReel.poster}
                controls
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={currentReel.alt}
              />
            </KineticMediaReveal>
          ) : (
            <KineticMediaReveal
              as="button"
              type="button"
              delay={0.14}
              triggerKey={`cs-hero-${suite.id}`}
              className={`cs-hero-frame${suite.portrait ? ' is-portrait-hero' : ''}`}
              onClick={() => openImageAt(suite.defaultIndex)}
              aria-label="Open flagship visual fullscreen"
            >
              {suite.portrait ? (
                <SmoothImg src={heroItem.src} alt={heroItem.alt} loading="eager" />
              ) : (
                <ParallaxImg src={heroItem.src} alt={heroItem.alt} distance={18} loading="eager" />
              )}
              <span className="cs-zoom-tag">
                {lang === 'id' ? 'Tap untuk Zoom Fullscreen ↗' : 'Tap to Inspect Fullscreen ↗'}
              </span>
            </KineticMediaReveal>
          )}
        </div>
      </section>

      {/* BAND 2: Deep Midnight Editorial Story Band (01 THE BRIEF / 02 THE EXECUTION / 03 THE RESULT) */}
      <section className="cs-story-band">
        <div className="wrap cs-narrow">
          <KineticSequenceItem as="span" index={0} y={10} className="midnight-mono">
            {lang === 'id' ? '( Cerita Proyek )' : '( The Story )'}
          </KineticSequenceItem>
          <KineticChars
            as="h2"
            className="cs-story-h2"
            text={lang === 'id' ? 'Bagaimana ini' : 'How it came'}
            italicText={lang === 'id' ? 'dikerjakan.' : 'together.'}
            stagger={0.024}
            triggerKey={`cs-story-h2-${suite.id}-${lang}`}
          />

          <div className="cs-chapters">
            {suite.story[lang].map((chapter, cIdx) => (
              <article key={chapter.num} className="cs-chapter-row">
                <KineticRule
                  className="cs-chapter-sweep"
                  delay={0.04}
                  triggerKey={`cs-ch-rule-${suite.id}-${chapter.num}`}
                />
                <div className="cs-chapter-head">
                  <span className="cs-chapter-num">{chapter.num}</span>
                  <KineticChars
                    as="span"
                    className="cs-chapter-label"
                    text={chapter.label}
                    delay={0.08}
                    stagger={0.032}
                    triggerKey={`cs-ch-lbl-${suite.id}-${chapter.num}-${lang}`}
                  />
                </div>
                <KineticWordStream
                  as="p"
                  className="cs-chapter-text"
                  text={chapter.text}
                  delay={0.18}
                  stagger={0.044}
                  triggerKey={`cs-ch-${suite.id}-${chapter.num}-${lang}-${cIdx}`}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: Complete Visual Gallery (All Renders / Screens / Reels with 2x Fullscreen Lightbox) */}
      <section className="cs-gallery-band">
        <div className="wrap">
          <div className="cs-gallery-head">
            <div>
              <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
                {lang === 'id'
                  ? `( Galeri Lengkap · ${suite.items.length} Aset )`
                  : `( Complete Archive · ${suite.items.length} Assets )`}
              </KineticSequenceItem>
              <KineticChars
                as="h2"
                className="editorial-h2"
                text={isReels ? (lang === 'id' ? 'Semua' : 'All') : lang === 'id' ? 'Inspeksi' : 'Inspect'}
                italicText={
                  isReels
                    ? lang === 'id'
                      ? 'reel lapangan.'
                      : 'field reels.'
                    : lang === 'id'
                      ? 'setiap detail.'
                      : 'every frame.'
                }
                stagger={0.03}
                triggerKey={`cs-gal-h2-${suite.id}-${lang}`}
              />
            </div>
            {!isReels && (
              <span className="mono-label">
                {lang === 'id' ? 'Ketuk foto mana saja untuk Zoom 2x' : 'Tap any frame for Fullscreen 2x Zoom'}
              </span>
            )}
          </div>

          {suite.id === 'spatial' && <BeforeAfterSlider lang={lang} />}

          {isReels ? (
            <div className="cs-reels-showcase">
              <div className="cs-reel-thumbs" role="tablist" aria-label="Select event reel">
                {videoItems.map((vid, vIdx) => (
                  <button
                    key={vid.src}
                    type="button"
                    role="tab"
                    aria-selected={vIdx === activeReelIdx}
                    className={`cs-reel-thumb-btn${vIdx === activeReelIdx ? ' is-active' : ''}`}
                    onClick={() => setActiveReelIdx(vIdx)}
                  >
                    <div className="cs-reel-thumb-img">
                      <img src={vid.poster} alt={vid.label} loading="lazy" />
                      <span className="cs-reel-thumb-num">0{vIdx + 1}</span>
                      <span className="cs-reel-thumb-play" aria-hidden="true">▶</span>
                    </div>
                    <span className="cs-reel-thumb-lbl">{vid.label}</span>
                  </button>
                ))}
              </div>

              {currentReel && (
                <div className="cs-active-reel-box">
                  <div className="cs-reel-player">
                    <video
                      key={currentReel.src}
                      src={currentReel.src}
                      poster={currentReel.poster}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label={currentReel.alt}
                    />
                  </div>
                  <div className="cs-reel-caption-bar">
                    <div>
                      <strong>{currentReel.label}</strong>
                      <span>{currentReel.alt}</span>
                    </div>
                    <a className="btn-editorial btn-ink-outline btn-sm" href={currentReel.src} target="_blank" rel="noopener noreferrer">
                      Open MP4 ↗
                    </a>
                  </div>
                </div>
              )}

              {imageItems.length > 0 && (
                <div className="cs-still-grid">
                  {imageItems.map((still, sIdx) => (
                    <KineticMediaReveal
                      as="button"
                      key={still.src}
                      type="button"
                      index={sIdx}
                      className="cs-gallery-card"
                      onClick={() => openImageAt(still.origIdx)}
                    >
                      <div className="cs-gallery-img-wrap">
                        <SmoothImg src={still.src} alt={still.alt} />
                      </div>
                      <div className="cs-gallery-cap">
                        <strong>{still.label}</strong>
                        <span>Fullscreen ↗</span>
                      </div>
                    </KineticMediaReveal>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className={`cs-gallery-grid${suite.portrait ? ' is-portrait-grid' : ''}`}>
              {suite.items.map((entry, idx) => (
                <KineticMediaReveal
                  as="button"
                  key={entry.src}
                  type="button"
                  index={idx}
                  stagger={0.09}
                  className={`cs-gallery-card${suite.portrait ? ' is-phone-card' : ''}`}
                  onClick={() => openImageAt(idx)}
                >
                  <div className="cs-gallery-img-wrap">
                    {suite.portrait ? (
                      <SmoothImg src={entry.src} alt={entry.alt} />
                    ) : (
                      <ParallaxImg src={entry.src} alt={entry.alt} distance={14} />
                    )}
                  </div>
                  <div className="cs-gallery-cap">
                    <strong>{entry.label}</strong>
                    <span>{String(idx + 1).padStart(2, '0')} / {String(suite.items.length).padStart(2, '0')} ↗</span>
                  </div>
                </KineticMediaReveal>
              ))}
            </div>
          )}

          {/* Bottom Case-Study Switcher & Next Project Banner */}
          <div className="cs-footer-nav">
            <div className="cs-quick-switch" role="tablist" aria-label="Switch case study">
              {SUITE_KEYS.map((key, idx) => (
                <button
                  key={key}
                  type="button"
                  className={`proj-tab-pill${key === projectKey ? ' is-active' : ''}`}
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
                          : key === 'explicator'
                            ? 'Web'
                            : 'Reels'}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="cs-next-banner"
              onClick={() => onSelectProject(nextSuiteKey)}
            >
              <div>
                <span className="midnight-mono">
                  {lang === 'id' ? 'Studi Kasus Berikutnya' : 'Next Case Study'}
                </span>
                <strong>{nextSuite.title[lang]}</strong>
              </div>
              <span className="cs-next-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen Detail Lightbox + 2x Zoom */}
      <AnimatePresence>
        {activeLbItem && (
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
                <strong>{activeLbItem.label}</strong>
                <span>{lightboxIdx + 1} / {imageItems.length}</span>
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
                <a className="lb-pill link-chip" href={activeLbItem.src} target="_blank" rel="noopener noreferrer">
                  Original
                </a>
                <button
                  type="button"
                  className="lb-close-btn"
                  onClick={() => {
                    setLightboxIdx(null);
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
              <img src={activeLbItem.src} alt={activeLbItem.alt} onClick={() => setZoomed((z) => !z)} />
            </div>

            <div className="lightbox-bottom">
              <button
                type="button"
                className="lb-step-btn"
                disabled={imageItems.length <= 1}
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
              >
                ‹
              </button>
              <span className="lb-hint">
                {lang === 'id'
                  ? 'Tap gambar atau Zoom untuk melihat detail'
                  : 'Tap image or press Zoom to inspect details'}
              </span>
              <button
                type="button"
                className="lb-step-btn"
                disabled={imageItems.length <= 1}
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
