import React, { useRef } from 'react';
import { CERTIFICATES } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticMediaReveal, KineticSequenceItem } from './KineticText.jsx';
import { AmbientCertRings } from './AmbientMotion.jsx';

export default function CertificatesSection({ lang, onOpenCertificates, onOpenCv }) {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} id="certificates" className="section-pad receipts-band">
      <AmbientCertRings hostRef={sectionRef} />
      <div className="wrap receipts-grid">
        <div className="receipts-copy">
          <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
            {lang === 'id' ? '( Sertifikat & Kredensial )' : '( Certificates & Credentials )'}
          </KineticSequenceItem>
          <KineticChars
            as="h2"
            className="editorial-h2"
            text={lang === 'id' ? 'Sertifikat &' : 'Verified'}
            italicText={lang === 'id' ? 'kredensial.' : 'credentials.'}
            stagger={0.028}
            triggerKey={`cert-h2-${lang}`}
          />
          <KineticWordStream
            as="p"
            delay={0.14}
            stagger={0.024}
            className="editorial-body"
            triggerKey={`cert-body-${lang}`}
            text={
              lang === 'id'
                ? 'Arsip piagam Praktik Profesi Mahasiswa di BNN Kab. Trenggalek, sertifikat workshop & KKN Nilai A, SK Kepengurusan HMJ BKI (Bidang Infokom), serta akreditasi BAN-PT prodi.'
                : 'Verified archive covering Student Professional Practice at BNN Trenggalek, Microexpression workshop, Grade A KKN service, HMJ BKI Infokom decree, and BAN-PT program accreditation.'
            }
          />

          <KineticSequenceItem index={2} baseDelay={0.1} className="receipts-tags">
            <span className="sticker-tag is-lime">BNN Kab. Trenggalek</span>
            <span className="sticker-tag is-coral">HMJ BKI · Infokom</span>
            <span className="sticker-tag is-outline">BAN-PT Baik Sekali</span>
          </KineticSequenceItem>

          <KineticSequenceItem index={3} baseDelay={0.12} className="cert-cta-row">
            <button
              type="button"
              className="btn-editorial btn-cobalt"
              onClick={() => onOpenCertificates(0)}
            >
              <span>{lang === 'id' ? 'Buka Tab Sertifikat' : 'Open Certificates Tab'}</span>
              <span aria-hidden="true">↗</span>
            </button>
            <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
              {lang === 'id' ? 'Buka CV ATS ↗' : 'Open ATS CV ↗'}
            </button>
          </KineticSequenceItem>
        </div>

        <KineticMediaReveal className="receipt-paper cert-manifest-paper" delay={0.06}>
          <div className="receipt-header">
            <strong>Certificates &amp; Credentials</strong>
            <span>M. Haeqal Haesyi · UIN SATU Tulungagung</span>
            <div className="receipt-meta-row">
              <span>Archive #2026-Cert</span>
              <span>2021 – 2024</span>
            </div>
          </div>

          <div className="receipt-divider" aria-hidden="true" />

          <ul className="receipt-list cert-interactive-list">
            {CERTIFICATES.map((cert, idx) => (
              <KineticSequenceItem as="li" key={cert.id} index={idx} baseDelay={0.06} stagger={0.085} y={16}>
                <button
                  type="button"
                  className="cert-row-btn"
                  onClick={() => onOpenCertificates(idx)}
                  aria-label={`${lang === 'id' ? 'Buka detail' : 'Open details for'} ${cert.title[lang]}`}
                >
                  <span className="r-qty">{cert.num}</span>
                  <div className="r-info">
                    <strong>{cert.title[lang]}</strong>
                    <small>{cert.subtitle[lang]}</small>
                  </div>
                  <span className="r-res cert-row-badge">
                    {cert.badge[lang]} <span aria-hidden="true">↗</span>
                  </span>
                </button>
              </KineticSequenceItem>
            ))}
          </ul>

          <div className="receipt-divider" aria-hidden="true" />

          <div className="receipt-total">
            <span>{lang === 'id' ? 'Total Dokumen Terverifikasi' : 'Verified Documents'}</span>
            <strong>05 Certs · Zoom &amp; PDF</strong>
          </div>
          <p className="receipt-foot-note">
            {lang === 'id'
              ? 'Ketuk item mana saja untuk membuka tab penuh ↗'
              : 'Tap any entry to open the full tab view ↗'}
          </p>
        </KineticMediaReveal>
      </div>
    </section>
  );
}
