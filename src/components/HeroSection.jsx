import React from 'react';
import { motion } from 'framer-motion';
import BackstagePass from './BackstagePass.jsx';
import { KineticSequenceItem, REMOTION_EASE } from './KineticText.jsx';

export default function HeroSection({ lang, onOpenCv }) {
  return (
    <section id="top" className="hero-cover">
      <div className="wrap hero-grid-wrap">
        <div className="hero-meta-strip">
          <span className="mono-label">
            {lang === 'id'
              ? 'desainer 3d & produk digital, vibe coding · mojokerto, id'
              : '3d spatial, digital product, vibe coding · mojokerto, id'}
          </span>
          <span className="mono-label">( portfolio ’26 )</span>
        </div>

        <div className="hero-stage-grid hero-stage-clean">
          <div className="hero-left-col">
            <motion.h1
              className="hero-display-title"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.09 } }
              }}
            >
              <span className="kw-mask">
                <motion.span
                  className="kw-word"
                  variants={{
                    hidden: { y: '108%', opacity: 0 },
                    visible: { y: '0%', opacity: 1, transition: { duration: 0.56, ease: REMOTION_EASE } }
                  }}
                >
                  M. Haeqal
                </motion.span>
              </span>
              <span className="kw-mask">
                <motion.span
                  className="kw-word serif-italic"
                  variants={{
                    hidden: { y: '108%', opacity: 0 },
                    visible: { y: '0%', opacity: 1, transition: { duration: 0.58, ease: REMOTION_EASE } }
                  }}
                >
                  Haesyi
                </motion.span>
              </span>
            </motion.h1>

            <KineticSequenceItem as="p" immediate index={1} baseDelay={0.14} className="hero-statement">
              {lang === 'id' ? (
                <>
                  Merancang <em className="serif-inline">ruang event 3D</em>, menjadi bagian dari
                  tim event organizer dalam menjalankan festival di beberapa kota, serta merilis
                  aplikasi utilitas mobile yang dipakai pelanggan Indonesia maupun luar negeri.
                </>
              ) : (
                <>
                  Designing <em className="serif-inline">3D event spaces</em>, working as part of
                  event organizer teams across multi-city festivals, and shipping mobile utility
                  apps used by buyers in Indonesia and abroad.
                </>
              )}
            </KineticSequenceItem>

            <KineticSequenceItem immediate index={2} baseDelay={0.18} className="hero-cta-row">
              <a href="#work" className="btn-editorial btn-cobalt">
                <span>{lang === 'id' ? 'Lihat Karya' : 'Explore Work'}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
                <span>{lang === 'id' ? 'Buka ATS CV 2026' : 'Read ATS CV 2026'}</span>
              </button>
            </KineticSequenceItem>
          </div>

          <div className="hero-right-col">
            <BackstagePass lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
