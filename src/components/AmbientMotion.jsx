import React from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const CUBE_FACES = ['front', 'back', 'right', 'left', 'top', 'bottom'];

function WireframeCube({ variant = 'primary' }) {
  return (
    <div className={`ambient-cube-mesh is-${variant}`}>
      {CUBE_FACES.map((face) => (
        <span key={face} className={`ambient-cube-face is-${face}`}>
          <span className="ambient-face-cross is-tl" />
          <span className="ambient-face-cross is-br" />
        </span>
      ))}
    </div>
  );
}

/**
 * Subtle editorial diagonal light sheen across the Hero canvas.
 */
export function AmbientHorizonSheen() {
  return (
    <div className="ambient-horizon-sheen" aria-hidden="true">
      <span className="ambient-sheen-band" />
    </div>
  );
}

/**
 * Isolated 3D spatial wireframe cubes for the midnight Selected Work band.
 * Keeps perspective on outer stage and preserve-3d on inner rig to avoid fill clipping.
 */
export function AmbientSpatialCubeStage({ hostRef }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 200,
    stiffness: 95,
    mass: 1.1
  });

  const scrollTiltX = useTransform(smoothProgress, [0, 1], [-12, 16]);
  const scrollSpinY = useTransform(smoothProgress, [0, 1], [-18, 28]);
  const floatY = useTransform(smoothProgress, [0, 1], [24, -28]);
  const secondaryFloatY = useTransform(smoothProgress, [0, 1], [-18, 22]);

  return (
    <div className="ambient-spatial-stage" aria-hidden="true">
      <motion.div
        className="ambient-cube-slot is-top-right"
        style={prefersReduced ? undefined : { y: floatY }}
      >
        <div className="ambient-cube-perspective">
          <motion.div
            className="ambient-cube-scroll-rig"
            style={prefersReduced ? { rotateX: 22, rotateY: -28 } : { rotateX: scrollTiltX, rotateY: scrollSpinY }}
          >
            <motion.div
              className="ambient-cube-orbit"
              animate={prefersReduced ? undefined : { rotateX: [18, 26, 18], rotateY: [0, 360] }}
              transition={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 42, repeat: Infinity, ease: 'linear' }
                    }
              }
            >
              <WireframeCube variant="primary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="ambient-cube-slot is-bottom-left"
        style={prefersReduced ? undefined : { y: secondaryFloatY }}
      >
        <div className="ambient-cube-perspective is-compact">
          <motion.div
            className="ambient-cube-scroll-rig"
            style={prefersReduced ? { rotateX: -20, rotateY: 32 } : { rotateX: scrollTiltX, rotateY: scrollSpinY }}
          >
            <motion.div
              className="ambient-cube-orbit"
              animate={prefersReduced ? undefined : { rotateX: [-24, -14, -24], rotateY: [360, 0] }}
              transition={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: { duration: 19, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 52, repeat: Infinity, ease: 'linear' }
                    }
              }
            >
              <WireframeCube variant="secondary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven architectural drafting paths (smooth Remotion-style spring pathLength).
 */
export function AmbientScrollPath({ hostRef }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ['start 85%', 'end 25%']
  });

  const smoothDraw = useSpring(scrollYProgress, {
    damping: 200,
    stiffness: 110,
    mass: 0.9
  });

  const secondaryDraw = useTransform(smoothDraw, [0.1, 0.95], [0, 1]);

  return (
    <div className="ambient-scroll-path-layer" aria-hidden="true">
      <svg
        className="ambient-scroll-svg"
        viewBox="0 0 1200 1100"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M -40 160 C 260 120, 320 340, 610 310 C 890 280, 960 470, 1240 430"
          className="ambient-route-stroke is-primary"
          style={prefersReduced ? { pathLength: 1 } : { pathLength: smoothDraw }}
        />
        <motion.path
          d="M 1240 660 C 930 620, 860 820, 560 790 C 280 760, 210 950, -40 920"
          className="ambient-route-stroke is-secondary"
          style={prefersReduced ? { pathLength: 1 } : { pathLength: secondaryDraw }}
        />
        <motion.circle
          cx="610"
          cy="310"
          r="5"
          className="ambient-route-node"
          style={prefersReduced ? { opacity: 0.5 } : { opacity: smoothDraw }}
        />
        <motion.circle
          cx="560"
          cy="790"
          r="5"
          className="ambient-route-node"
          style={prefersReduced ? { opacity: 0.5 } : { opacity: secondaryDraw }}
        />
      </svg>
    </div>
  );
}
