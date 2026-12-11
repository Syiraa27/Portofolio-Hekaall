import React from 'react';
import { motion } from 'framer-motion';
import BackstagePass from './BackstagePass.jsx';

export default function HeroSection({ lang, onOpenCv }) {
  return (
    <section id="top" className="hero-cover">
      <div className="wrap hero-grid-wrap">
        <div className="hero-meta-strip">
          <span className="mono-label">
            {lang === 'id'
              ? 'desainer 3d & produk digital · mojokerto, id'
              : '3d spatial & digital product · mojokerto, id'}
          </span>
          <span className="mono-label">( portfolio ’26 )</span>
        </div>

        <div className="hero-stage-grid hero-stage-clean">
          <div className="hero-left-col">
            <motion.h1
              className="hero-display-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <span>M. Haeqal</span>
              <span className="serif-italic">Haesyi</span>
            </motion.h1>

            <motion.p
              className="hero-statement"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {lang === 'id' ? (
                <>
                  Merancang <em className="serif-inline">ruang event 3D</em>, mengawal produksi
                  festival 6 kota, dan merilis aplikasi utilitas mobile yang benar-benar dipakai
                  pelanggan Indonesia maupun luar negeri.
                </>
              ) : (
                <>
                  Designing <em className="serif-inline">3D event spaces</em>, leading 6-city
                  festival logistics, and shipping mobile utility apps used by buyers across
                  Indonesia and abroad.
                </>
              )}
            </motion.p>

            <motion.div
              className="hero-cta-row"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              <a href="#work" className="btn-editorial btn-cobalt">
                <span>{lang === 'id' ? 'Lihat Karya' : 'Explore Work'}</span>
                <span aria-hidden="true">↓</span>
              </a>
              <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
                <span>{lang === 'id' ? 'Buka ATS CV 2026' : 'Read ATS CV 2026'}</span>
              </button>
            </motion.div>
          </div>

          <div className="hero-right-col">
            <BackstagePass lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
