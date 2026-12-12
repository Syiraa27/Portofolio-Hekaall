import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATES, SHOWCASES } from '../data/portfolioData.js';
import {
  KineticChars,
  KineticWordStream,
  KineticRule,
  KineticMediaReveal,
  KineticSequenceItem,
  REMOTION_EASE,
  VIEWPORT_TRIGGER
} from './KineticText.jsx';

const SUITE_KEYS = ['spatial', 'workspace', 'hub', 'explicator', 'reels'];

export default function CertificatesDetailView({
  lang,
  initialIndex = 0,
  onSelectProject,
  onBack
}) {
  const safeInit = initialIndex >= 0 && initialIndex < CERTIFICATES.length ? initialIndex : 0;
  const [selectedIdx, setSelectedIdx] = useState(safeInit);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const canvasRef = useRef(null);
  const lbTouchRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setSelectedIdx(safeInit);
    setLightboxIdx(null);
    setZoomed(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [safeInit]);

  useEffect(() => {
    if (zoomed && canvasRef.current) {
      requestAnimationFrame(() => {
        const el = canvasRef.current;
        if (!el) return;
        el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
        el.scrollTop = Math.max(0, (el.scrollHeight - el.clientHeight) / 4);
      });
    }
  }, [zoomed]);

  const stepLightbox = (dir) => {
    if (lightboxIdx === null) return;
    setLightboxIdx((prev) => (prev + dir + CERTIFICATES.length) % CERTIFICATES.length);
    setZoomed(false);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
          setZoomed(false);
        } else {
          onBack();
        }
      } else if (lightboxIdx !== null && e.key === 'ArrowRight') {
        stepLightbox(1);
      } else if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        stepLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, onBack]);

  const activeCert = CERTIFICATES[selectedIdx] || CERTIFICATES[0];
  const activeLbCert = lightboxIdx !== null ? CERTIFICATES[lightboxIdx] : null;

  const openLightboxAt = (idx) => {
    setZoomed(false);
    setLightboxIdx(idx);
  };

  const highlights =
    lang === 'id'
      ? [
          {
            num: '01',
            label: 'PRAKTIK & PENGABDIAN',
            text: 'Menyelesaikan Praktik Profesi Mahasiswa (PPM) di Satker BNN Kabupaten Trenggalek serta program Kuliah Kerja Nyata (KKN) Gelombang 2 UIN SATU Tulungagung dengan predikat Nilai A.'
          },
          {
            num: '02',
            label: 'ORGANISASI & PELATIHAN',
            text: 'Tercatat resmi dalam SK Dekan No. 79 Tahun 2021 sebagai Anggota Bidang Informasi dan Komunikasi (Infokom) HMJ BKI Periode 2021 (Halaman 4), serta mengikuti Workshop Microexpression.'
          },
          {
            num: '03',
            label: 'AKREDITASI PRODI',
            text: 'Lulusan Program Studi Sarjana Bimbingan Konseling Islam, UIN Sayyid Ali Rahmatullah Tulungagung yang terakreditasi "Baik Sekali" oleh BAN-PT (SK No. 4165/SK/BAN-PT/Ak.KP/S/V/2024).'
          }
        ]
      : [
          {
            num: '01',
            label: 'FIELD PRACTICE & SERVICE',
            text: 'Completed Student Professional Practice (PPM) at BNN Kabupaten Trenggalek and Wave 2 Community Service (KKN) at UIN SATU Tulungagung with Grade A.'
          },
          {
            num: '02',
            label: 'ORGANIZATION & TRAINING',
            text: 'Appointed via Dean Decree No. 79 of 2021 as Member of the Information & Communication Division (Infokom), HMJ BKI Period 2021 (Page 4), alongside Microexpression workshop training.'
          },
          {
            num: '03',
            label: 'PROGRAM ACCREDITATION',
            text: 'Graduate of the Bachelor Program in Bimbingan Konseling Islam at UIN Sayyid Ali Rahmatullah Tulungagung, accredited "Baik Sekali" by BAN-PT (Decree No. 4165/SK/BAN-PT/Ak.KP/S/V/2024).'
          }
        ];

  return (
    <motion.div
      className="case-study-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
    >
      {/* BAND 1: Warm Editorial Cream Header & Interactive Featured Certificate Stage */}
      <section className="cs-hero-band">
        <div className="wrap cs-narrow">
          <KineticSequenceItem immediate index={0} baseDelay={0.03} y={10} triggerKey={`cert-top-${lang}`} className="cs-top-row">
            <span className="cs-case-code">( CERTIFICATES · 05 DOCS )</span>
            <button type="button" className="cs-all-work-btn" onClick={onBack}>
              <span>←</span>
              <span>{lang === 'id' ? 'KEMBALI' : 'BACK TO HOME'}</span>
            </button>
          </KineticSequenceItem>

          <h1 className="cs-mega-title">
            {[lang === 'id' ? 'Sertifikat &' : 'Certificates &', lang === 'id' ? 'Kredensial' : 'Credentials'].map(
              (line, i) => (
                <KineticChars
                  key={`cert-line-${lang}-${i}`}
                  as="span"
                  immediate
                  delay={0.08 + i * 0.22}
                  stagger={0.042}
                  text={line}
                  triggerKey={`cert-t-${lang}-${i}`}
                />
              )
            )}
          </h1>

          <KineticRule immediate delay={0.34} triggerKey={`cert-rule-${lang}`} />

          <KineticWordStream
            as="p"
            immediate
            delay={0.4}
            stagger={0.036}
            className="cs-tagline"
            triggerKey={`cert-tag-${lang}`}
            text={
              lang === 'id'
                ? 'Piagam lapangan, organisasi kampus, workshop, dan akreditasi akademik yang siap'
                : 'Field awards, campus leadership decrees, training, and academic credentials ready to'
            }
            italicText={lang === 'id' ? 'diverifikasi.' : 'verify.'}
          />

          <dl className="cs-meta-table">
            {[
              { dt: lang === 'id' ? 'PENERIMA' : 'RECIPIENT', dd: 'M. Haeqal Haesyi' },
              {
                dt: lang === 'id' ? 'LEMBAGA' : 'ISSUERS',
                dd: 'BNN Kab. Trenggalek · UIN SATU Tulungagung · BAN-PT'
              },
              {
                dt: lang === 'id' ? 'DOKUMEN' : 'DOCUMENTS',
                dd:
                  lang === 'id'
                    ? 'Piagam PPM, Workshop, KKN (Nilai A), SK Infokom (PDF 5 Hal.), Akreditasi'
                    : 'PPM Award, Workshop, KKN (Grade A), Infokom Decree (5-Page PDF), Accreditation'
              },
              { dt: lang === 'id' ? 'TAHUN' : 'PERIOD', dd: '2021 – 2024' }
            ].map((row, rIdx) => (
              <KineticSequenceItem
                key={`cert-meta-${rIdx}`}
                immediate
                index={rIdx}
                baseDelay={0.54}
                stagger={0.085}
                y={14}
                triggerKey={`cert-meta-${lang}-${rIdx}`}
                className="cs-meta-row"
              >
                <dt>{row.dt}</dt>
                <dd>{row.dd}</dd>
              </KineticSequenceItem>
            ))}
          </dl>

          {/* Selector Pills for Featured Certificate */}
          <KineticSequenceItem index={0} baseDelay={0.08} className="cs-reel-pills cert-tab-pills" role="tablist" aria-label="Select certificate">
            {CERTIFICATES.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={idx === selectedIdx}
                className={`cs-reel-pill${idx === selectedIdx ? ' is-active' : ''}`}
                onClick={() => setSelectedIdx(idx)}
              >
                <span>{cert.num}</span>
                <span>{cert.shortLabel[lang]}</span>
              </button>
            ))}
          </KineticSequenceItem>

          {/* Featured Certificate Preview Frame — animates cleanly on every tab switch */}
          <div className="cert-featured-stage">
            <AnimatePresence mode="wait">
              <motion.button
                key={`cert-stage-${activeCert.id}`}
                type="button"
                className={`cs-hero-frame cert-hero-frame${activeCert.portrait ? ' is-portrait-cert' : ''}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 210, damping: 22 }}
                onClick={() => openLightboxAt(selectedIdx)}
                aria-label={`${lang === 'id' ? 'Buka zoom fullscreen' : 'Open fullscreen zoom'}: ${activeCert.title[lang]}`}
              >
                <motion.img
                  src={activeCert.src}
                  alt={activeCert.alt}
                  initial={{ scale: 1.07 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.62, ease: REMOTION_EASE }}
                />
                <span className="cs-zoom-tag">
                  {lang === 'id' ? 'Tap untuk Zoom Fullscreen ↗' : 'Tap to Inspect Fullscreen ↗'}
                </span>
              </motion.button>
            </AnimatePresence>

            <div className="cert-featured-meta">
              <div className="cert-featured-copy">
                <span className="mono-label">
                  {activeCert.num} · {activeCert.date[lang]} · {activeCert.issuer}
                </span>
                <KineticChars
                  as="strong"
                  immediate
                  delay={0.04}
                  stagger={0.026}
                  text={activeCert.title[lang]}
                  triggerKey={`fc-t-${activeCert.id}-${lang}`}
                />
                <KineticWordStream
                  as="p"
                  immediate
                  delay={0.14}
                  stagger={0.028}
                  text={activeCert.desc[lang]}
                  triggerKey={`fc-d-${activeCert.id}-${lang}`}
                />
              </div>
              <div className="cert-featured-actions">
                <button
                  type="button"
                  className="btn-editorial btn-ink-outline btn-sm"
                  onClick={() => openLightboxAt(selectedIdx)}
                >
                  {lang === 'id' ? 'Zoom 2x Fullscreen ↗' : 'Inspect 2x Zoom ↗'}
                </button>
                {activeCert.fullPdf && (
                  <a
                    className="btn-editorial btn-cobalt btn-sm"
                    href={activeCert.fullPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {activeCert.fullPdfLabel[lang]}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Deep Midnight Credential Highlights */}
      <section className="cs-story-band">
        <div className="wrap cs-narrow">
          <KineticSequenceItem as="span" index={0} y={10} className="midnight-mono">
            {lang === 'id' ? '( RINGKASAN KREDENSIAL )' : '( CREDENTIAL HIGHLIGHTS )'}
          </KineticSequenceItem>
          <KineticChars
            as="h2"
            className="cs-story-h2"
            text={lang === 'id' ? 'Rekam resmi &' : 'Official records &'}
            italicText={lang === 'id' ? 'dokumen asli.' : 'verified proof.'}
            stagger={0.024}
            triggerKey={`cert-story-h2-${lang}`}
          />

          <div className="cs-chapters">
            {highlights.map((item, hIdx) => (
              <KineticSequenceItem
                as="article"
                key={item.num}
                index={hIdx}
                baseDelay={0.05}
                stagger={0.08}
                className="cs-chapter-row"
              >
                <div className="cs-chapter-head">
                  <span className="cs-chapter-num">{item.num}</span>
                  <span className="cs-chapter-label">{item.label}</span>
                </div>
                <KineticWordStream
                  as="p"
                  className="cs-chapter-text"
                  text={item.text}
                  delay={0.08 + hIdx * 0.05}
                  stagger={0.022}
                  triggerKey={`cert-hl-${item.num}-${lang}`}
                />
              </KineticSequenceItem>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: Complete Certificate Gallery Grid + SK Full PDF Link */}
      <section className="cs-gallery-band">
        <div className="wrap">
          <div className="cs-gallery-head">
            <div>
              <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
                {lang === 'id'
                  ? `( GALERI SERTIFIKAT · ${CERTIFICATES.length} DOKUMEN )`
                  : `( COMPLETE ARCHIVE · ${CERTIFICATES.length} DOCUMENTS )`}
              </KineticSequenceItem>
              <KineticChars
                as="h2"
                className="editorial-h2"
                text={lang === 'id' ? 'Semua' : 'All'}
                italicText={lang === 'id' ? 'sertifikat.' : 'certificates.'}
                stagger={0.032}
                triggerKey={`cert-gal-h2-${lang}`}
              />
            </div>
            <span className="mono-label">
              {lang === 'id'
                ? 'Ketuk sertifikat untuk Zoom 2x · SK mendukung PDF penuh'
                : 'Tap any certificate for 2x Zoom · Decree supports full PDF'}
            </span>
          </div>

          <div className="cs-gallery-grid cert-gallery-grid">
            {CERTIFICATES.map((cert, idx) => (
              <KineticMediaReveal
                as="article"
                key={cert.id}
                index={idx}
                stagger={0.08}
                className="cs-gallery-card cert-gallery-card"
              >
                <button
                  type="button"
                  className="cert-card-trigger"
                  onClick={() => openLightboxAt(idx)}
                  aria-label={`${lang === 'id' ? 'Perbesar' : 'Inspect'} ${cert.title[lang]}`}
                >
                  <div className={`cs-gallery-img-wrap cert-img-wrap${cert.portrait ? ' is-portrait-doc' : ''}`}>
                    <motion.img
                      src={cert.src}
                      alt={cert.alt}
                      loading="lazy"
                      initial={{ scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={VIEWPORT_TRIGGER}
                      transition={{ duration: 0.65, ease: REMOTION_EASE }}
                    />
                  </div>
                  <div className="cs-gallery-cap">
                    <strong>{cert.title[lang]}</strong>
                    <span>{cert.num} / 0{CERTIFICATES.length} ↗</span>
                  </div>
                  <p className="cert-card-sub">{cert.issuer} · {cert.date[lang]}</p>
                </button>

                {cert.fullPdf && (
                  <div className="cert-card-pdf-bar">
                    <span className="mono-label">
                      {lang === 'id' ? 'Preview Hal. 1 · Nama di Hal. 4' : 'Page 1 Preview · Listed on Page 4'}
                    </span>
                    <a
                      className="btn-editorial btn-cobalt btn-sm"
                      href={cert.fullPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {cert.fullPdfLabel[lang]}
                    </a>
                  </div>
                )}
              </KineticMediaReveal>
            ))}
          </div>

          {/* Bottom Case-Study Switcher */}
          <div className="cs-footer-nav">
            <div className="cs-quick-switch" role="tablist" aria-label="Jump to portfolio projects">
              {SUITE_KEYS.map((key, idx) => (
                <button
                  key={key}
                  type="button"
                  className="proj-tab-pill"
                  onClick={() => onSelectProject(key)}
                >
                  <span>0{idx + 1}</span>
                  <span>
                    {key === 'spatial'
                      ? '3D'
                      : key === 'workspace'
                        ? 'Workspace'
                        : key === 'hub'
                          ? 'Hub'
                          : key === 'explicator'
                            ? 'Web'
                            : 'Reels'}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="cs-next-banner"
              onClick={() => onSelectProject('spatial')}
            >
              <div>
                <span className="midnight-mono">
                  {lang === 'id' ? 'JELAJAHI STUDI KASUS PROYEK' : 'EXPLORE PROJECT CASE STUDIES'}
                </span>
                <strong>{SHOWCASES.spatial.title[lang]}</strong>
              </div>
              <span className="cs-next-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen Detail Lightbox + 2x Zoom + Optional Full PDF Button */}
      <AnimatePresence>
        {activeLbCert && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen certificate viewer"
          >
            <div className="lightbox-top">
              <div className="lightbox-meta">
                <strong>{activeLbCert.title[lang]}</strong>
                <span>{lightboxIdx + 1} / {CERTIFICATES.length}</span>
              </div>
              <div className="lightbox-actions">
                <button
                  type="button"
                  className={`lb-pill${zoomed ? ' is-active' : ''}`}
                  aria-pressed={zoomed}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? 'Fit 1x' : 'Zoom 2x'}
                </button>
                {activeLbCert.fullPdf ? (
                  <a
                    className="lb-pill link-chip"
                    href={activeLbCert.fullPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {lang === 'id' ? 'PDF Penuh ↗' : 'Full PDF ↗'}
                  </a>
                ) : (
                  <a
                    className="lb-pill link-chip"
                    href={activeLbCert.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Original
                  </a>
                )}
                <button
                  type="button"
                  className="lb-close-btn"
                  onClick={() => {
                    setLightboxIdx(null);
                    setZoomed(false);
                  }}
                  aria-label="Close fullscreen"
                >
                  ×
                </button>
              </div>
            </div>

            <div
              ref={canvasRef}
              className={`lightbox-stage${zoomed ? ' is-zoomed' : ''}`}
              onTouchStart={(e) => {
                if (zoomed || !e.changedTouches[0]) {
                  lbTouchRef.current.x = 0;
                  return;
                }
                lbTouchRef.current = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
              }}
              onTouchEnd={(e) => {
                if (zoomed || !lbTouchRef.current.x || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - lbTouchRef.current.x;
                const dy = e.changedTouches[0].clientY - lbTouchRef.current.y;
                lbTouchRef.current.x = 0;
                if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                  stepLightbox(dx < 0 ? 1 : -1);
                }
              }}
            >
              <img src={activeLbCert.src} alt={activeLbCert.alt} onClick={() => setZoomed((z) => !z)} />
            </div>

            <div className="lightbox-bottom">
              <button
                type="button"
                className="lb-step-btn"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous certificate"
              >
                ‹
              </button>
              <span className="lb-hint">
                {activeLbCert.fullPdf
                  ? lang === 'id'
                    ? 'Halaman 1 SK · Ketuk PDF Penuh di atas untuk 5 halaman lengkap'
                    : 'Decree Page 1 · Tap Full PDF above to open all 5 pages'
                  : lang === 'id'
                    ? 'Tap gambar atau Zoom untuk membaca detail'
                    : 'Tap image or press Zoom to read details'}
              </span>
              <button
                type="button"
                className="lb-step-btn"
                onClick={() => stepLightbox(1)}
                aria-label="Next certificate"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
