import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

export default function BackstagePass({ lang }) {
  const [flipped, setFlipped] = useState(false);
  const draggingRef = useRef(false);

  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const tiltZ = useTransform(dragX, [-160, 160], [-11, 11]);
  const lanyardStretch = useTransform(dragY, [-40, 140], [0.85, 1.45]);

  const rules =
    lang === 'id'
      ? [
          { num: '01', text: 'ukur sampai sentimeter, bukan kira-kira' },
          { num: '02', text: 'rilis produk yang benar-benar dibeli user' },
          { num: '03', text: 'jaga panggung & server tetap hidup' }
        ]
      : [
          { num: '01', text: 'measure in centimeters, never guess' },
          { num: '02', text: 'ship real utilities people actually buy' },
          { num: '03', text: 'keep stages & servers live on site' }
        ];

  return (
    <div className="pass-rig">
      <motion.div className="lanyard-strap" style={{ scaleY: lanyardStretch }} aria-hidden="true">
        <span className="lanyard-clip" />
      </motion.div>

      <motion.div
        className="pass-drag-shell"
        drag
        dragSnapToOrigin
        dragElastic={0.26}
        dragTransition={{ bounceStiffness: 280, bounceDamping: 18 }}
        style={{ x: dragX, y: dragY, rotate: tiltZ }}
        whileTap={{ scale: 0.985 }}
        onDragStart={() => {
          draggingRef.current = true;
        }}
        onDragEnd={() => {
          setTimeout(() => {
            draggingRef.current = false;
          }, 90);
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
        <motion.div
          className="pass-card-3d"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        >
          {/* FRONT FACE */}
          <div className="pass-face pass-front">
            <div className="pass-slot" aria-hidden="true" />
            <div className="pass-top-bar">
              <span className="pass-badge-lime">ALL ACCESS</span>
              <span className="pass-num">NO. 026</span>
            </div>

            <div className="pass-portrait-wrap">
              <img
                src="assets/images/hekaall-portrait.webp"
                alt="Portrait of M. Haeqal Haesyi"
                width="580"
                height="786"
                draggable={false}
              />
              <span className="pass-status-sticker">ON SITE · 6 CITIES</span>
            </div>

            <div className="pass-identity">
              <strong>M. Haeqal Haesyi</strong>
              <span>3D Spatial · Field PIC · Digital Product</span>
            </div>

            <div className="pass-foot">
              <span>MOJOKERTO, ID</span>
              <span>HEKAALL.MY.ID</span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="pass-face pass-back">
            <div className="pass-slot" aria-hidden="true" />
            <div className="pass-top-bar">
              <span className="pass-badge-coral">BACKSTAGE</span>
              <span className="pass-num">SEASON ’26</span>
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
              <span>{lang === 'id' ? 'valid musim ’26 · hekaall.my.id' : 'valid season ’26 · hekaall.my.id'}</span>
              <span>cemenkoi27@gmail.com</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p className="pass-cue">
        {lang === 'id' ? '( tarik kartu · ketuk untuk balik )' : '( pull me · tap to flip )'}
      </p>
    </div>
  );
}
