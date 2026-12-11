import React from 'react';
import { CAPABILITIES, TIMELINE } from '../data/portfolioData.js';

export default function AboutAndServices({ lang, onOpenCv }) {
  return (
    <section id="services" className="section-pad">
      <div className="wrap">
        <div className="section-head-stack">
          <span className="mono-label">
            {lang === 'id' ? '( keahlian & alat kerja · 12 bidang )' : '( capabilities & toolkit · 12 disciplines )'}
          </span>
          <h2 className="editorial-h2">
            {lang === 'id' ? (
              <>
                Dari <em className="serif-italic">gambar 3D</em> hingga rilis aplikasi.
              </>
            ) : (
              <>
                From <em className="serif-italic">3D stagecraft</em> to shipped software.
              </>
            )}
          </h2>
        </div>

        <div className="capabilities-matrix">
          {CAPABILITIES.map((cap) => (
            <div key={cap.num} className="cap-cell">
              <div className="cap-top">
                <span>{cap.num}</span>
                <span>{cap.tag}</span>
              </div>
              <strong>{cap.title}</strong>
              <small>{cap.note}</small>
            </div>
          ))}
        </div>

        <div className="timeline-block">
          <div className="section-head-row">
            <div>
              <span className="mono-label">
                {lang === 'id' ? '( pengalaman & pendidikan · 2019–2026 )' : '( experience & education · 2019–2026 )'}
              </span>
              <h2 className="editorial-h2">
                {lang === 'id' ? (
                  <>
                    Rekam jejak <em className="serif-italic">lapangan & digital.</em>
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
      </div>
    </section>
  );
}
