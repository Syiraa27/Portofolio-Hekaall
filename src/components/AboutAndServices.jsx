import React from 'react';
import { TIMELINE } from '../data/portfolioData.js';
import { KineticWords, KineticSequenceItem } from './KineticText.jsx';

export default function AboutAndServices({ lang, onOpenCv }) {
  return (
    <section id="timeline" className="section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <div>
            <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
              {lang === 'id' ? '( pengalaman & pendidikan · 2019–2026 )' : '( experience & education · 2019–2026 )'}
            </KineticSequenceItem>
            <KineticWords
              as="h2"
              className="editorial-h2"
              text={lang === 'id' ? 'Rekam jejak' : 'Career'}
              italicText={lang === 'id' ? 'lapangan & digital.' : 'timeline.'}
            />
          </div>

          <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
            {lang === 'id' ? 'Unduh / Lihat CV ATS 2026 ↗' : 'View / Download ATS CV 2026 ↗'}
          </button>
        </div>

        <div className="timeline-table">
          {TIMELINE.map((row, idx) => (
            <KineticSequenceItem
              as="article"
              key={row.role + row.year}
              index={idx}
              baseDelay={0.04}
              stagger={0.06}
              y={18}
              className="timeline-item"
            >
              <span className="tl-year">{row.year}</span>
              <div className="tl-role">
                <h3>{row.role}</h3>
                <span>{row.org}</span>
              </div>
              <p className="tl-desc">{row.desc[lang]}</p>
            </KineticSequenceItem>
          ))}
        </div>
      </div>
    </section>
  );
}
