import React, { useState, useRef } from 'react';
import { KineticSequenceItem } from './KineticText.jsx';

export default function BeforeAfterSlider({
  lang,
  beforeSrc = 'assets/images/projects/display-stand-spec.jpg',
  afterSrc = 'assets/images/projects/display-stand-render.jpg'
}) {
  const [percent, setPercent] = useState(50);
  const frameRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setPercent(Math.max(4, Math.min(96, raw)));
  };

  return (
    <KineticSequenceItem index={0} baseDelay={0.04} className="ba-compare-block">
      <div className="ba-compare-head">
        <div>
          <span className="mono-label">
            {lang === 'id' ? '( Perbandingan Interaktif · Geser Kiri / Kanan )' : '( Interactive Compare · Drag Left / Right )'}
          </span>
          <h3 className="ba-compare-title">
            {lang === 'id' ? 'Gambar Kerja (cm) vs 3D Render' : 'Shop Drawing (cm) vs 3D Render'}
          </h3>
        </div>
        <span className="ba-compare-pct" aria-hidden="true">
          {Math.round(percent)}%
        </span>
      </div>

      <div
        ref={frameRef}
        className="ba-stage"
        data-cursor={lang === 'id' ? 'Geser ↔' : 'Drag ↔'}
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      >
        {/* Base Layer: 3D Render */}
        <img
          src={afterSrc}
          alt={lang === 'id' ? 'Hasil 3D Render Display Stand 3 Tingkat' : '3-Tier Display Stand 3D Render'}
          className="ba-img ba-img-after"
          draggable={false}
        />

        {/* Clipped Top Layer: Orthographic Shop Drawing (cm) */}
        <div
          className="ba-before-clip"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={lang === 'id' ? 'Gambar Kerja Ortografik Display Stand Ukuran Sentimeter' : 'Orthographic Centimeter Shop Drawing'}
            className="ba-img ba-img-before"
            draggable={false}
          />
        </div>

        {/* Corner Badges */}
        <span className="ba-pill ba-pill-left">
          {lang === 'id' ? 'Gambar Kerja (cm)' : 'Shop Drawing (cm)'}
        </span>
        <span className="ba-pill ba-pill-right">
          {lang === 'id' ? '3D Render' : '3D Render'}
        </span>

        {/* Divider Line & Tactile Handle */}
        <div className="ba-divider" style={{ left: `${percent}%` }} aria-hidden="true">
          <span className="ba-knob">‹ ›</span>
        </div>

        {/* Accessible Range Overlay for Keyboard & Assistive Control */}
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(percent)}
          onChange={(e) => setPercent(Number(e.target.value))}
          className="ba-range-input"
          aria-label={
            lang === 'id'
              ? 'Geser untuk membandingkan Gambar Kerja sentimeter dan 3D Render'
              : 'Slide to compare centimeter Shop Drawing and 3D Render'
          }
        />
      </div>
    </KineticSequenceItem>
  );
}
