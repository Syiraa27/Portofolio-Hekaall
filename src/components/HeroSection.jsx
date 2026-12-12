import React from 'react';
import BackstagePass from './BackstagePass.jsx';
import { KineticChars, KineticWordStream, KineticSequenceItem } from './KineticText.jsx';

export default function HeroSection({ lang, onOpenCv }) {
  const heroDesc =
    lang === 'id'
      ? 'Merancang ruang event 3D, menjadi bagian dari tim event organizer dalam menjalankan festival di beberapa kota, serta merilis aplikasi utilitas mobile yang dipakai pelanggan Indonesia maupun luar negeri.'
      : 'Designing 3D event spaces, working as part of event organizer teams across multi-city festivals, and shipping mobile utility apps used by buyers in Indonesia and abroad.';

  return (
    <section id="top" className="hero-cover">
      <div className="wrap hero-grid-wrap">
        <div className="hero-meta-strip">
          <KineticWordStream
            as="span"
            immediate
            delay={0.02}
            stagger={0.03}
            className="mono-label"
            triggerKey={`meta-${lang}`}
            text={
              lang === 'id'
                ? 'desainer 3d & produk digital, vibe coding · mojokerto, id'
                : '3d spatial, digital product, vibe coding · mojokerto, id'
            }
          />
          <span className="mono-label">( portfolio ’26 )</span>
        </div>

        <div className="hero-stage-grid hero-stage-clean">
          <div className="hero-left-col">
            <h1 className="hero-display-title">
              <KineticChars
                as="span"
                immediate
                delay={0.04}
                stagger={0.035}
                text="M. Haeqal"
                triggerKey="hero-name-1"
              />
              <KineticChars
                as="span"
                immediate
                delay={0.28}
                stagger={0.042}
                italicText="Haesyi"
                triggerKey="hero-name-2"
              />
            </h1>

            <KineticWordStream
              as="p"
              immediate
              delay={0.34}
              stagger={0.024}
              className="hero-statement"
              triggerKey={`hero-desc-${lang}`}
              text={heroDesc}
            />

            <KineticSequenceItem immediate index={2} baseDelay={0.42} className="hero-cta-row">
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
