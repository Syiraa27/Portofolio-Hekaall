import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticMediaReveal, KineticSequenceItem, ParallaxImg, RollingLabel } from './KineticText.jsx';
import { AmbientSpatialCubeStage } from './AmbientMotion.jsx';

const SUITE_META = [
  { id: 'spatial', sticker: '3D Spatial', stickerTone: 'lime', year: '2024 – 2025', tilt: -1.4 },
  { id: 'workspace', sticker: 'Mobile App', stickerTone: 'coral', year: '2025 – 2026', tilt: 1.4 },
  { id: 'hub', sticker: 'Admin Hub', stickerTone: 'lime', year: '2025 – 2026', tilt: -1.2 },
  { id: 'store', sticker: 'Web Store', stickerTone: 'coral', year: '2026', tilt: 1.2 },
  { id: 'explicator', sticker: 'Team Web', stickerTone: 'lime', year: '2025 – 2026', tilt: -1.2 },
  { id: 'reels', sticker: 'Live Reels', stickerTone: 'coral', year: '2024 – 2025', tilt: 1.2 }
];

function TiltWorkCard({ children, className, onClick, index, stagger, immediate, cursorLabel }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const springRx = useSpring(rx, { stiffness: 260, damping: 24, mass: 0.55 });
  const springRy = useSpring(ry, { stiffness: 260, damping: 24, mass: 0.55 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const updateTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    rx.set((0.5 - py) * 5.2);
    ry.set((px - 0.5) * 6.2);
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <KineticMediaReveal
      as="div"
      index={index}
      stagger={stagger}
      immediate={immediate}
      className="tilt-card-perspective"
    >
      <motion.article
        className={className}
        data-cursor={cursorLabel}
        style={{ rotateX: springRx, rotateY: springRy, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.985 }}
        onPointerMove={updateTilt}
        onPointerDown={updateTilt}
        onPointerLeave={resetTilt}
        onPointerUp={resetTilt}
        onPointerCancel={resetTilt}
        onClick={onClick}
      >
        <span
          className="tilt-card-glare"
          aria-hidden="true"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(255, 253, 249, 0.22), rgba(216, 231, 188, 0.08) 42%, transparent 72%)`
          }}
        />
        {children}
      </motion.article>
    </KineticMediaReveal>
  );
}

export default function WorkShowcase({ lang, onOpenProject }) {
  const [filter, setFilter] = useState('all');
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const filters = [
    { id: 'all', label: lang === 'id' ? 'Semua · 6' : 'All · 6' },
    { id: 'spatial', label: '3D Spatial' },
    { id: 'apps', label: lang === 'id' ? 'App & Web · 4' : 'Apps & Web · 4' },
    { id: 'reels', label: 'Reels' }
  ];

  const visible = SUITE_META.filter((m) => {
    const suite = SHOWCASES[m.id];
    return filter === 'all' || suite.filterGroup === filter;
  });

  // Lazy play muted preview reel only when card enters viewport
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            vid.muted = true;
            vid.playsInline = true;
            vid.play().catch(() => {});
          } else if (!vid.paused) {
            vid.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [filter]);

  return (
    <section ref={sectionRef} id="work" className="work-midnight-band">
      <AmbientSpatialCubeStage hostRef={sectionRef} />
      <div className="wrap">
        <div className="work-band-head">
          <div>
            <KineticSequenceItem as="span" index={0} y={10} className="midnight-mono">
              {lang === 'id' ? '2024 – 2026 · 06 Proyek Terpisah' : '2024 – 2026 · 06 Separated Projects'}
            </KineticSequenceItem>
            <KineticChars
              as="h2"
              className="midnight-h2"
              text={lang === 'id' ? 'Karya' : 'Selected'}
              italicText={lang === 'id' ? 'pilihan.' : 'work.'}
              stagger={0.032}
              triggerKey={`work-h2-${lang}`}
            />
          </div>

          <div className="work-filter-bar" role="tablist" aria-label="Filter projects">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`work-filter-pill${active ? ' is-active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="midnightWorkFilter"
                      className="work-filter-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="work-filter-txt">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="juno-work-grid">
          {visible.map((meta, idx) => {
            const suite = SHOWCASES[meta.id];
            const previewItem = suite.items[suite.defaultIndex] || suite.items[0];
            const isReels = meta.id === 'reels';

            return (
              <TiltWorkCard
                key={`${meta.id}-${filter}`}
                index={idx}
                stagger={0.09}
                immediate={filter !== 'all'}
                cursorLabel={lang === 'id' ? 'Buka ↗' : 'View ↗'}
                className="juno-project-card"
                onClick={() => onOpenProject(meta.id)}
              >
                <div className={`juno-card-media${suite.portrait ? ' is-phone-media' : ''}`}>
                  <span className={`card-corner-badge is-${meta.stickerTone}`}>
                    {meta.sticker}
                  </span>
                  {isReels ? (
                    <video
                      ref={videoRef}
                      src={previewItem.src}
                      poster={previewItem.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={previewItem.alt}
                    />
                  ) : suite.portrait ? (
                    <div className="juno-phone-frame">
                      <img src={previewItem.src} alt={previewItem.alt} loading="lazy" />
                    </div>
                  ) : (
                    <ParallaxImg src={previewItem.src} alt={previewItem.alt} distance={14} />
                  )}
                </div>

                <div className="juno-card-content">
                  <span className="juno-card-meta">
                    {lang === 'id' ? suite.categoryId : suite.category} · {meta.year} · {suite.countLabel[lang]}
                  </span>
                  <KineticChars
                    as="h3"
                    text={suite.title[lang]}
                    stagger={0.018}
                    delay={0.04}
                    immediate={filter !== 'all'}
                    triggerKey={`card-t-${meta.id}-${filter}-${lang}`}
                  />
                  <KineticWordStream
                    as="p"
                    text={suite.cardDesc[lang]}
                    stagger={0.022}
                    delay={0.14}
                    immediate={filter !== 'all'}
                    triggerKey={`card-d-${meta.id}-${filter}-${lang}`}
                  />

                  <div className="juno-card-actions">
                    <button
                      type="button"
                      className="juno-view-btn has-roll"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProject(meta.id);
                      }}
                    >
                      <RollingLabel>{lang === 'id' ? 'Buka Proyek' : 'View Project'}</RollingLabel>
                      <span aria-hidden="true">↗</span>
                    </button>
                    {suite.liveUrl && (
                      <a
                        className="juno-live-btn"
                        href={suite.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{lang === 'id' ? 'Web Live' : 'Live Site'}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </TiltWorkCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
