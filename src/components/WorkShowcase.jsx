import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticSequenceItem } from './KineticText.jsx';

const SUITE_META = [
  { id: 'spatial', sticker: '3D SPATIAL', stickerTone: 'lime', year: '2024 – 2025', tilt: -1.4 },
  { id: 'workspace', sticker: 'MOBILE APP', stickerTone: 'coral', year: '2025 – 2026', tilt: 1.4 },
  { id: 'hub', sticker: 'ADMIN HUB', stickerTone: 'lime', year: '2025 – 2026', tilt: -1.2 },
  { id: 'explicator', sticker: 'TEAM WEB', stickerTone: 'lime', year: '2025 – 2026', tilt: 1.2 },
  { id: 'reels', sticker: 'LIVE REELS', stickerTone: 'coral', year: '2024 – 2025', tilt: -1.2 }
];

export default function WorkShowcase({ lang, onOpenProject }) {
  const [filter, setFilter] = useState('all');
  const videoRef = useRef(null);

  const filters = [
    { id: 'all', label: lang === 'id' ? 'Semua (5)' : 'All (5)' },
    { id: 'spatial', label: '3D Spatial' },
    { id: 'apps', label: lang === 'id' ? 'App & Web (3)' : 'Apps & Web (3)' },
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
    <section id="work" className="work-midnight-band">
      <div className="wrap">
        <div className="work-band-head">
          <div>
            <KineticSequenceItem as="span" index={0} y={10} className="midnight-mono">
              2024 – 2026 · 05 SEPARATED PROJECTS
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
          {visible.map((meta) => {
            const suite = SHOWCASES[meta.id];
            const previewItem = suite.items[suite.defaultIndex] || suite.items[0];
            const isReels = meta.id === 'reels';

            return (
              <motion.article
                layout
                key={meta.id}
                className="juno-project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 26 }}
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
                    <img src={previewItem.src} alt={previewItem.alt} loading="lazy" />
                  )}
                </div>

                <div className="juno-card-content">
                  <span className="juno-card-meta">
                    {(lang === 'id' ? suite.categoryId : suite.category).toUpperCase()} · {meta.year} · {suite.countLabel[lang].toUpperCase()}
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

                  <button
                    type="button"
                    className="juno-view-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProject(meta.id);
                    }}
                  >
                    <span>{lang === 'id' ? 'BUKA PROYEK' : 'VIEW PROJECT'}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
