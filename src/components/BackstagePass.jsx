import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export default function BackstagePass({ lang }) {
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const draggingRef = useRef(false);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const tiltZ = useTransform(dragX, [-160, 160], [-10, 10]);
  const strapEndX = useTransform(dragX, (x) => 1 + x);
  const strapEndY = useTransform(dragY, (y) => Math.max(10, 48 + y));
  const pointerShift = useMotionValue(0);
  const sheenX = useTransform([dragX, pointerShift], ([dx, px]) => {
    const combined = Math.max(-180, Math.min(180, dx + px));
    return `${combined * 0.55}%`;
  });
  const sheenOpacity = useTransform([dragX, pointerShift], ([dx, px]) => {
    const mag = Math.min(1, (Math.abs(dx) + Math.abs(px)) / 130);
    return 0.14 + mag * 0.22;
  });

  const rules =
    lang === 'id'
      ? [
          { num: '01', text: 'desain 3D yang detail, kreatif, dan tetap proper' },
          { num: '02', text: 'rilis produk yang benar-benar dibutuhkan user' },
          { num: '03', text: 'menerima laporan & menjaga server tetap berfungsi' },
          { num: '04', text: 'suka mencoba experience yang baru' }
        ]
      : [
          { num: '01', text: 'detailed, creative, and proper 3D design' },
          { num: '02', text: 'ship products users genuinely need' },
          { num: '03', text: 'handle bug reports & keep servers running' },
          { num: '04', text: 'always eager to try new experiences' }
        ];

  return (
    <div className="pass-rig">
      {/* Elastic SVG lanyard always anchored at top (0,0) and locked into card clasp (dragX, 48 + dragY) */}
      <div className="lanyard-anchor-stage" aria-hidden="true">
        <span className="lanyard-top-pin" />
        <svg className="lanyard-svg" width="2" height="2" viewBox="0 0 2 2" overflow="visible">
          <motion.line
            x1={1}
            y1={0}
            x2={strapEndX}
            y2={strapEndY}
            className="lanyard-ribbon-outer"
            strokeWidth={18}
            strokeLinecap="round"
          />
          <motion.line
            x1={1}
            y1={0}
            x2={strapEndX}
            y2={strapEndY}
            className="lanyard-ribbon-inner"
            strokeWidth={6}
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <motion.div
        className="pass-drag-shell"
        drag
        dragSnapToOrigin
        dragElastic={0.28}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 19 }}
        style={{ x: dragX, y: dragY, rotate: tiltZ }}
        whileTap={{ scale: 0.985 }}
        onDragStart={() => {
          draggingRef.current = true;
          setIsDragging(true);
          window.dispatchEvent(new CustomEvent('hekaall:pass-pull'));
        }}
        onDrag={(e) => {
          window.dispatchEvent(
            new CustomEvent('hekaall:pass-pull', {
              detail: { clientX: e.clientX, clientY: e.clientY }
            })
          );
        }}
        onDragEnd={() => {
          setIsDragging(false);
          setTimeout(() => {
            draggingRef.current = false;
          }, 90);
        }}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const norm = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 240;
          pointerShift.set(norm);
        }}
        onPointerLeave={() => {
          pointerShift.set(0);
        }}
        onClick={() => {
          if (!draggingRef.current) setFlipped((prev) => !prev);
        }}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={
          lang === 'id'
            ? 'Kartu akses Hekaall. Tarik atau ketuk untuk membalik kartu.'
            : 'Hekaall backstage pass. Drag or tap to flip card.'
        }
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
      >
        <span className="lanyard-attached-clasp" aria-hidden="true" />

        {/* Subtle idle pendulum breathing sway anchored at top clasp; pauses instantly on drag */}
        <motion.div
          className="pass-sway-shell"
          animate={isDragging ? { rotate: 0 } : { rotate: [-1.15, 1.15, -1.15] }}
          transition={
            isDragging
              ? { duration: 0.18 }
              : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <motion.div
            className="pass-card-3d"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            {/* FRONT FACE */}
            <div className="pass-face pass-front">
              <motion.span
                className="pass-foil-sheen"
                style={{ x: sheenX, opacity: sheenOpacity }}
                aria-hidden="true"
              />
              <div className="pass-slot" aria-hidden="true" />
              <div className="pass-top-bar">
                <span className="pass-badge-lime">About Me</span>
              </div>

              <div className="pass-portrait-wrap">
                <img
                  src="assets/images/hekaall-portrait.webp"
                  alt="Portrait of M. Haeqal Haesyi"
                  width="580"
                  height="786"
                  draggable={false}
                />
              </div>

              <div className="pass-identity">
                <strong>M. Haeqal Haesyi</strong>
                <span>3D Spatial · Field PIC · Digital Product</span>
              </div>

              <div className="pass-foot">
                <span>Mojokerto, ID</span>
                <span>hekaall.my.id</span>
              </div>
            </div>

            {/* BACK FACE */}
            <div className="pass-face pass-back">
              <motion.span
                className="pass-foil-sheen"
                style={{ x: sheenX, opacity: sheenOpacity }}
                aria-hidden="true"
              />
              <div className="pass-slot" aria-hidden="true" />
              <div className="pass-top-bar">
                <span className="pass-badge-coral">Backstage</span>
                <span className="pass-num">Season ’26</span>
              </div>

              <div className="pass-rules-head">
                <p>{lang === 'id' ? 'Prinsip kerja.' : 'Field rules.'}</p>
              </div>

              <ul className="pass-rules-list">
                {rules.map((r) => (
                  <li key={r.num}>
                    <span className="rule-num">{r.num}</span>
                    <span>{r.text}</span>
                  </li>
                ))}
              </ul>

              <div className="pass-back-foot">
                <span>hekaall.my.id</span>
                <span>cemenkoi27@gmail.com</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <p className="pass-cue">
        {lang === 'id'
          ? flipped
            ? '( tutup kartu · tekan untuk kembali )'
            : '( tarik kartu · tekan untuk balik )'
          : flipped
            ? '( close card · tap to flip back )'
            : '( pull me · tap to flip )'}
      </p>
    </div>
  );
}
