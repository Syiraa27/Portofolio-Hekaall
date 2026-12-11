import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SHOWCASES } from '../data/portfolioData.js';

const SUITE_ORDER = ['spatial', 'workspace', 'hub', 'reels'];

export default function WorkShowcase({ lang, selectedIndexMap, onSelectPreview, onOpenShowcase }) {
  const [filter, setFilter] = useState('all');
  const [reelPlaying, setReelPlaying] = useState(false);
  const [userPausedReel, setUserPausedReel] = useState(false);
  const videoRef = useRef(null);

  const filters = [
    { id: 'all', label: lang === 'id' ? 'Semua (4)' : 'All (4)' },
    { id: 'spatial', label: '3D Spatial' },
    { id: 'apps', label: lang === 'id' ? 'Aplikasi (2)' : 'Apps (2)' },
    { id: 'reels', label: lang === 'id' ? 'Reel Lapangan' : 'Field Reels' }
  ];

  const visibleSuites = SUITE_ORDER.map((k) => SHOWCASES[k]).filter(
    (s) => filter === 'all' || s.filterGroup === filter
  );

  // Lazy viewport video control: play muted when card enters view, pause when scrolled away
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userPausedReel) {
            vid.muted = true;
            vid.playsInline = true;
            vid.play().then(() => setReelPlaying(true)).catch(() => setReelPlaying(false));
          } else if (!entry.isIntersecting && !vid.paused) {
            vid.pause();
            setReelPlaying(false);
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [userPausedReel, filter]);

  const handleToggleReel = (e) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setUserPausedReel(false);
      vid.muted = true;
      vid.play().then(() => setReelPlaying(true)).catch(() => setReelPlaying(false));
    } else {
      setUserPausedReel(true);
      vid.pause();
      setReelPlaying(false);
    }
  };

  const handleSwitchReel = (e, idx) => {
    e.stopPropagation();
    onSelectPreview('reels', idx);
    const vid = videoRef.current;
    const nextItem = SHOWCASES.reels.items[idx];
    if (vid && nextItem && nextItem.type === 'video') {
      vid.pause();
      vid.poster = nextItem.poster || '';
      vid.src = nextItem.src;
      vid.load();
      setUserPausedReel(false);
      vid.muted = true;
      vid.play().then(() => setReelPlaying(true)).catch(() => setReelPlaying(false));
    }
  };

  return (
    <section id="work" className="section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <div>
            <span className="mono-label">
              {lang === 'id' ? '( karya pilihan · 4 arsip )' : '( selected work · 4 archives )'}
            </span>
            <h2 className="editorial-h2">
              {lang === 'id' ? (
                <>
                  Proyek <em className="serif-italic">terkurasi.</em>
                </>
              ) : (
                <>
                  Selected <em className="serif-italic">work.</em>
                </>
              )}
            </h2>
          </div>

          <div className="filter-pill-bar" role="tablist" aria-label="Filter projects">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill${active ? ' is-active' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="workFilterPill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="filter-pill-text">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="work-cards-grid">
          {visibleSuites.map((suite) => {
            const activeIdx = selectedIndexMap[suite.id] ?? suite.defaultIndex;
            const currentItem = suite.items[activeIdx] || suite.items[0];
            const isReels = suite.id === 'reels';

            return (
              <motion.article
                layout
                key={suite.id}
                className="work-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              >
                {isReels ? (
                  <div className="work-media work-media-video">
                    <video
                      ref={videoRef}
                      src={currentItem.type === 'video' ? currentItem.src : SHOWCASES.reels.items[0].src}
                      poster={currentItem.poster || SHOWCASES.reels.items[0].poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={currentItem.alt}
                    />
                    <button
                      type="button"
                      className="media-pill-left"
                      onClick={handleToggleReel}
                      aria-label={reelPlaying ? 'Pause reel preview' : 'Play reel preview'}
                    >
                      {reelPlaying ? 'Pause' : 'Play'}
                    </button>
                    <span className="media-pill-right">
                      {currentItem.label} · {activeIdx + 1}/{suite.items.length}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`work-media${suite.portrait ? ' work-media-phone' : ''}`}
                    onClick={() => onOpenShowcase(suite.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${suite.title[lang]} gallery`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenShowcase(suite.id);
                      }
                    }}
                  >
                    {suite.portrait ? (
                      <div className="phone-mockup-shell">
                        <img
                          src={currentItem.src}
                          alt={currentItem.alt}
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <img
                        src={currentItem.src}
                        alt={currentItem.alt}
                        loading="lazy"
                      />
                    )}
                    <span className="media-pill-right">
                      {currentItem.label} · {activeIdx + 1}/{suite.items.length}
                    </span>
                  </div>
                )}

                <div className="work-card-body">
                  <div className="work-meta-row">
                    <span className={`work-cat-badge is-${suite.accent}`}>
                      {lang === 'id' ? suite.categoryId : suite.category}
                    </span>
                    <span className="mono-count">{suite.countLabel[lang]}</span>
                  </div>

                  <h3>{suite.title[lang]}</h3>
                  <p>{suite.cardDesc[lang]}</p>

                  <div className="quick-chip-row" role="group" aria-label={`Switch ${suite.title[lang]} preview`}>
                    {suite.quickTabs.map((tab) => (
                      <button
                        key={tab.label}
                        type="button"
                        className={`quick-chip${activeIdx === tab.index ? ' is-active' : ''}`}
                        onClick={(e) =>
                          isReels
                            ? handleSwitchReel(e, tab.index)
                            : (e.stopPropagation(), onSelectPreview(suite.id, tab.index))
                        }
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="btn-card-open"
                    onClick={() => onOpenShowcase(suite.id)}
                  >
                    <span>{suite.ctaLabel[lang]}</span>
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
