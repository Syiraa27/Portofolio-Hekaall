import React from 'react';
import { motion } from 'framer-motion';
import { RECEIPT_ITEMS } from '../data/portfolioData.js';

export default function ReceiptsSection({ lang, onOpenCv }) {
  return (
    <section id="receipts" className="section-pad receipts-band">
      <div className="wrap receipts-grid">
        <div className="receipts-copy">
          <span className="mono-label">
            {lang === 'id' ? '( klien & bukti kerja )' : '( clients & delivered work )'}
          </span>
          <h2 className="editorial-h2">
            {lang === 'id' ? (
              <>
                Semua tercatat di <em className="serif-italic">struk produksi.</em>
              </>
            ) : (
              <>
                I keep the <em className="serif-italic">receipts.</em>
              </>
            )}
          </h2>
          <p className="editorial-body">
            {lang === 'id'
              ? 'Mulai dari gambar kerja sentimeter SketchUp, koordinasi kru di 6 kota untuk Dancow dan Festival 76, hingga merilis aplikasi Pevita Workspace & Pevita Hub untuk pembeli Indonesia dan luar negeri.'
              : 'From centimeter-accurate SketchUp shop drawings and 6-city festival crew logistics for Dancow and Djarum 76, to shipping Pevita Workspace & Pevita Hub for buyers in Indonesia and abroad.'}
          </p>

          <div className="receipts-tags">
            <span className="sticker-tag is-lime">UIN SATU Tulungagung</span>
            <span className="sticker-tag is-coral">Hartaka Indonesia</span>
            <span className="sticker-tag is-outline">ID / EN Support</span>
          </div>

          <button type="button" className="btn-editorial btn-ink-outline" onClick={onOpenCv}>
            {lang === 'id' ? 'Lihat CV ATS Lengkap (2026) ↗' : 'Inspect Full ATS CV (2026) ↗'}
          </button>
        </div>

        <motion.div
          className="receipt-paper"
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          <div className="receipt-header">
            <strong>HEKAALL PRODUCTION STUDIO</strong>
            <span>MOJOKERTO · EAST JAVA · HEKAALL.MY.ID</span>
            <div className="receipt-meta-row">
              <span>MANIFEST #2026-HKL</span>
              <span>2024 – 2026</span>
            </div>
          </div>

          <div className="receipt-divider" aria-hidden="true" />

          <ul className="receipt-list">
            {RECEIPT_ITEMS.map((item) => (
              <li key={item.name} className="receipt-item">
                <span className="r-qty">{item.qty}</span>
                <div className="r-info">
                  <strong>{item.name}</strong>
                  <small>{item.meta}</small>
                </div>
                <span className="r-res">{item.result}</span>
              </li>
            ))}
          </ul>

          <div className="receipt-divider" aria-hidden="true" />

          <div className="receipt-total">
            <span>{lang === 'id' ? 'TOTAL ARSIP TERVERIFIKASI' : 'VERIFIED ARCHIVE TOTAL'}</span>
            <strong>05 SUITES · 53 ASSETS</strong>
          </div>
          <p className="receipt-foot-note">
            REF: @HARTAKA_INDONESIA · @JALANJALANHEPPIII76
          </p>
        </motion.div>
      </div>
    </section>
  );
}
