import React from 'react';
import SkillsDeck from './SkillsDeck.jsx';
import { TIMELINE } from '../data/portfolioData.js';

export default function AboutAndServices({ lang, onOpenCv, onOpenProject }) {
  return (
    <>
      <SkillsDeck lang={lang} onOpenProject={onOpenProject} />

      <section id="timeline" className="section-pad">
        <div className="wrap">
          <div className="section-head-row">
            <div>
              <span className="mono-label">
                {lang === 'id' ? '( pengalaman & pendidikan · 2019–2026 )' : '( experience & education · 2019–2026 )'}
              </span>
              <h2 className="editorial-h2">
                {lang === 'id' ? (
                  <>
                    Rekam jejak <em className="serif-italic">lapangan &amp; digital.</em>
                  </>
                ) : (
                  <>
                    Career <em className="serif-italic">timeline.</em>
                  </>
                )}
              </h2>
            </div>

            <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
              {lang === 'id' ? 'Unduh / Lihat CV ATS 2026 ↗' : 'View / Download ATS CV 2026 ↗'}
            </button>
          </div>

          <div className="timeline-table">
            {TIMELINE.map((row) => (
              <article key={row.role + row.year} className="timeline-item">
                <span className="tl-year">{row.year}</span>
                <div className="tl-role">
                  <h3>{row.role}</h3>
                  <span>{row.org}</span>
                </div>
                <p className="tl-desc">{row.desc[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
