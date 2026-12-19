import React, { useRef } from 'react';
import BackstagePass from './BackstagePass.jsx';
import { AmbientHorizonSheen, AmbientPlexus } from './AmbientMotion.jsx';
import {
  KineticChars,
  KineticWordStream,
  KineticSequenceItem,
  KineticCounter,
  KineticTypewriter,
  RollingLabel,
  MagneticWrap,
  BlueprintBackdrop
} from './KineticText.jsx';

export default function HeroSection({ lang, onOpenCv }) {
  const heroRef = useRef(null);
  const typewriterPhrases =
    lang === 'id'
      ? [
          'Desainer 3D & Tata Ruang Event',
          'Produk Digital & Agentic Coding',
          'PIC Logistik & Support FOH',
          'Berbasis di Mojokerto, Indonesia'
        ]
      : [
          '3D Spatial & Event Layout Designer',
          'Digital Products & Agentic Coding',
          'Logistics PIC & FOH Event Support',
          'Based in Mojokerto, Indonesia'
        ];
  const metrics = [
    { target: 10, suffix: '+', pad: 0, label: lang === 'id' ? 'Kota Roadshow' : 'Roadshow Cities' },
    { target: 57, suffix: '+', pad: 0, label: lang === 'id' ? 'Modul App' : 'App Modules' },
    { target: 6, suffix: '', pad: 2, label: lang === 'id' ? 'Studi Kasus' : 'Case Studies' },
    { target: 5, suffix: '', pad: 2, label: lang === 'id' ? 'Sertifikat Resmi' : 'Verified Certs' }
  ];
  const heroDesc =
    lang === 'id'
      ? 'Merancang ruang event 3D, menjadi bagian dari tim event organizer dalam menjalankan festival di beberapa kota, serta merilis aplikasi utilitas mobile yang dipakai pelanggan Indonesia maupun luar negeri.'
      : 'Designing 3D event spaces, working as part of event organizer teams across multi-city festivals, and shipping mobile utility apps used by buyers in Indonesia and abroad.';

  return (
    <section ref={heroRef} id="top" className="hero-cover has-blueprint">
      <AmbientHorizonSheen hostRef={heroRef} />
      <AmbientPlexus hostRef={heroRef} variant="hero" />
      <BlueprintBackdrop
        label={lang === 'id' ? 'SKALA 1:100 · TATA RUANG & DIGITAL' : 'SCALE 1:100 · SPATIAL & DIGITAL'}
      />
      <div className="wrap hero-grid-wrap">
        <div className="hero-meta-strip">
          <KineticTypewriter
            phrases={typewriterPhrases}
            className="mono-label hero-typewriter"
          />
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
              <MagneticWrap>
                <a href="#work" className="btn-editorial btn-cobalt has-roll">
                  <RollingLabel>{lang === 'id' ? 'Lihat Karya' : 'Explore Work'}</RollingLabel>
                  <span aria-hidden="true">↓</span>
                </a>
              </MagneticWrap>
              <MagneticWrap>
                <button type="button" className="btn-editorial btn-ink-outline has-roll" onClick={onOpenCv}>
                  <RollingLabel>{lang === 'id' ? 'Buka CV ATS' : 'Open ATS CV'}</RollingLabel>
                </button>
              </MagneticWrap>
            </KineticSequenceItem>
          </div>

          <div className="hero-right-col">
            <BackstagePass lang={lang} />
          </div>
        </div>

        <div className="hero-metrics-strip" aria-label={lang === 'id' ? 'Ringkasan capaian' : 'Key metrics'}>
          {metrics.map((m, idx) => (
            <KineticSequenceItem
              key={m.label}
              index={idx}
              baseDelay={0.04}
              stagger={0.07}
              y={16}
              className="hero-metric-cell"
            >
              <KineticCounter
                target={m.target}
                suffix={m.suffix}
                pad={m.pad}
                className="hero-metric-num"
                triggerKey={`hm-${idx}-${lang}`}
              />
              <span className="hero-metric-lbl">{m.label}</span>
            </KineticSequenceItem>
          ))}
        </div>
      </div>
    </section>
  );
}
