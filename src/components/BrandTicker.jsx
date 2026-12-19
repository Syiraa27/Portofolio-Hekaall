import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion
} from 'framer-motion';

const TICKER_ITEMS = [
  'Dancow Indonesia Cerdas',
  'Djarum 76 Festival IAK',
  'Samsung Quest #GalaxyS25',
  'Himbara Gala Dinner',
  'Sukun Indonesia',
  'Pevita Store',
  'Pevita Workspace',
  'Pevita Hub',
  'Explicator Web',
  'BNN Kab. Trenggalek',
  'UIN SATU Tulungagung'
];

function wrapPercent(min, max, val) {
  const range = max - min;
  return ((((val - min) % range) + range) % range) + min;
}

export default function BrandTicker({ lang }) {
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const directionRef = useRef(-1);
  const pausedRef = useRef(false);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 48,
    stiffness: 320
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3.2], {
    clamp: false
  });

  useAnimationFrame((_time, delta) => {
    if (prefersReduced) return;
    const dt = Math.min(delta, 48) / 1000;
    const vf = velocityFactor.get();

    if (vf < -0.08) {
      directionRef.current = 1;
    } else if (vf > 0.08) {
      directionRef.current = -1;
    }

    const baseSpeed = pausedRef.current ? 0.45 : 2.35;
    let moveBy = directionRef.current * baseSpeed * dt;
    if (!pausedRef.current) {
      moveBy += directionRef.current * Math.min(Math.abs(vf), 4.5) * 1.65 * dt;
    }

    const next = wrapPercent(-50, 0, baseX.get() + moveBy);
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      className="brand-ticker-band"
      aria-label={lang === 'id' ? 'Daftar klien dan karya' : 'Clients and featured works'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') pausedRef.current = true;
      }}
      onPointerLeave={() => {
        pausedRef.current = false;
      }}
      onPointerDown={() => {
        pausedRef.current = true;
      }}
      onPointerUp={() => {
        pausedRef.current = false;
      }}
      onPointerCancel={() => {
        pausedRef.current = false;
      }}
    >
      <div className="brand-ticker-mask">
        <motion.div className="brand-ticker-track" style={{ x }}>
          {[0, 1].map((dup) => (
            <div key={dup} className="brand-ticker-group" aria-hidden={dup === 1 ? 'true' : undefined}>
              {TICKER_ITEMS.map((item, idx) => (
                <span key={`${dup}-${item}`} className="brand-ticker-item">
                  <span className={idx % 2 === 1 ? 'brand-ticker-serif' : 'brand-ticker-sans'}>
                    {item}
                  </span>
                  <span className="brand-ticker-sep" aria-hidden="true">/</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
