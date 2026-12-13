import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

const CUBE_FACES = ['front', 'back', 'right', 'left', 'top', 'bottom'];

/**
 * Shared viewport activity guard so ambient canvas loops and infinite orbits
 * automatically sleep when their section is offscreen.
 */
function useViewportActive(targetRef) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = targetRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setActive(entry.isIntersecting);
        }
      },
      { rootMargin: '140px 0px 140px 0px', threshold: 0.01 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [targetRef]);

  return active;
}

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
 * Lightweight 60fps interactive Plexus / Constellation network (<canvas>).
 * Adaptive node count + capped DPR + automatic offscreen pause.
 */
export function AmbientPlexus({ hostRef, variant = 'hero' }) {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const inView = useViewportActive(hostRef);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef?.current || canvas?.parentElement;
    if (!canvas || !host) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const pointer = { x: -9999, y: -9999, active: false, pulse: 0 };
    const nodes = [];

    const readTheme = () => {
      isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    };

    const seedNodes = (w, h) => {
      const narrow = w < 720;
      const count =
        variant === 'hero'
          ? narrow
            ? 24
            : 40
          : narrow
            ? 16
            : 26;
      const speedScale = variant === 'hero' ? 0.34 : 0.24;

      nodes.length = 0;
      for (let i = 0; i < count; i += 1) {
        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = speedScale * (0.6 + ((i * 37) % 10) / 14);
        nodes.push({
          x: ((i * 97 + 31) % Math.max(1, Math.round(w))) * 0.96 + w * 0.02,
          y: ((i * 139 + 53) % Math.max(1, Math.round(h))) * 0.94 + h * 0.03,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: i % 4 === 0 ? 2.4 : 1.65,
          accent: i % 5 === 0
        });
      }
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes(width, height);
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);

      const linkDist = width < 720 ? 118 : 148;
      const linkDistSq = linkDist * linkDist;
      const pointerDist = 170;
      const pointerDistSq = pointerDist * pointerDist;

      const lineRGB = isDark ? '216, 231, 188' : '85, 102, 156';
      const accentRGB = isDark ? '243, 208, 192' : '27, 32, 52';
      const maxLineAlpha = isDark ? (variant === 'hero' ? 0.24 : 0.18) : (variant === 'hero' ? 0.26 : 0.19);
      const nodeAlpha = isDark ? 0.44 : 0.36;

      if (pointer.pulse > 0.01) {
        pointer.pulse *= 0.94;
      } else {
        pointer.pulse = 0;
      }

      if (advance) {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d2 = dx * dx + dy * dy;
            if (d2 > 16 && d2 < pointerDistSq) {
              const pull = (1 - Math.sqrt(d2) / pointerDist) * (0.016 + pointer.pulse * 0.045);
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }

          if (n.x < 8) {
            n.x = 8;
            n.vx = Math.abs(n.vx);
          } else if (n.x > width - 8) {
            n.x = width - 8;
            n.vx = -Math.abs(n.vx);
          }
          if (n.y < 8) {
            n.y = 8;
            n.vy = Math.abs(n.vy);
          } else if (n.y > height - 8) {
            n.y = height - 8;
            n.vy = -Math.abs(n.vy);
          }
        }
      }

      // Connect nearby nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * maxLineAlpha;
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < pointerDistSq) {
            const pAlpha = (1 - Math.sqrt(pd2) / pointerDist) * (maxLineAlpha + 0.16);
            ctx.strokeStyle = `rgba(${accentRGB}, ${pAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(${n.accent ? accentRGB : lineRGB}, ${nodeAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!inView || document.hidden || prefersReduced) return;
      drawFrame(true);
      raf = requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPassPull = (e) => {
      const rect = host.getBoundingClientRect();
      if (typeof e.detail?.clientX === 'number' && typeof e.detail?.clientY === 'number') {
        pointer.x = e.detail.clientX - rect.left;
        pointer.y = e.detail.clientY - rect.top;
      } else {
        pointer.x = rect.width * 0.65;
        pointer.y = rect.height * 0.45;
      }
      pointer.active = true;
      pointer.pulse = 1;
    };

    const onVisibility = () => {
      if (!document.hidden && inView && !prefersReduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    drawFrame(false);

    if (inView && !prefersReduced && !document.hidden) {
      raf = requestAnimationFrame(tick);
    }

    const themeObs = new MutationObserver(() => {
      readTheme();
      if (prefersReduced || !inView) drawFrame(false);
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resizeObs =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    resizeObs?.observe(host);

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('hekaall:pass-pull', onPassPull);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      resizeObs?.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('hekaall:pass-pull', onPassPull);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [hostRef, variant, inView, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className={`ambient-plexus-canvas is-${variant}`}
      aria-hidden="true"
    />
  );
}

/**
 * Subtle editorial diagonal light sheen across the Hero canvas (pauses when offscreen).
 */
export function AmbientHorizonSheen({ hostRef }) {
  const inView = useViewportActive(hostRef);
  return (
    <div className={`ambient-horizon-sheen${inView ? '' : ' is-paused'}`} aria-hidden="true">
      <span className="ambient-sheen-band" />
    </div>
  );
}

/**
 * Isolated 3D spatial wireframe modules across top, middle, and lower Selected Work band.
 * Visible on both desktop and mobile; orbital loops pause automatically when offscreen.
 */
export function AmbientSpatialCubeStage({ hostRef }) {
  const prefersReduced = useReducedMotion();
  const inView = useViewportActive(hostRef);
  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 200,
    stiffness: 95,
    mass: 1.1
  });

  const scrollTiltX = useTransform(smoothProgress, [0, 1], [-14, 18]);
  const scrollSpinY = useTransform(smoothProgress, [0, 1], [-22, 32]);
  const floatTopY = useTransform(smoothProgress, [0, 1], [22, -26]);
  const floatMidY = useTransform(smoothProgress, [0, 1], [-18, 24]);
  const floatBotY = useTransform(smoothProgress, [0, 1], [16, -22]);

  const animateActive = !prefersReduced && inView;

  return (
    <div className="ambient-spatial-stage" aria-hidden="true">
      <motion.div
        className="ambient-cube-slot is-top-right"
        style={prefersReduced ? undefined : { y: floatTopY }}
      >
        <div className="ambient-cube-perspective">
          <motion.div
            className="ambient-cube-scroll-rig"
            style={prefersReduced ? { rotateX: 22, rotateY: -28 } : { rotateX: scrollTiltX, rotateY: scrollSpinY }}
          >
            <motion.div
              className="ambient-cube-orbit"
              animate={animateActive ? { rotateX: [18, 26, 18], rotateY: [0, 360] } : undefined}
              transition={
                animateActive
                  ? {
                      rotateX: { duration: 16, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 42, repeat: Infinity, ease: 'linear' }
                    }
                  : undefined
              }
            >
              <WireframeCube variant="primary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="ambient-cube-slot is-mid-left"
        style={prefersReduced ? undefined : { y: floatMidY }}
      >
        <div className="ambient-cube-perspective">
          <motion.div
            className="ambient-cube-scroll-rig"
            style={prefersReduced ? { rotateX: -18, rotateY: 28 } : { rotateX: scrollTiltX, rotateY: scrollSpinY }}
          >
            <motion.div
              className="ambient-cube-orbit"
              animate={animateActive ? { rotateX: [-22, -12, -22], rotateY: [360, 0] } : undefined}
              transition={
                animateActive
                  ? {
                      rotateX: { duration: 19, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 48, repeat: Infinity, ease: 'linear' }
                    }
                  : undefined
              }
            >
              <WireframeCube variant="secondary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="ambient-cube-slot is-bottom-right"
        style={prefersReduced ? undefined : { y: floatBotY }}
      >
        <div className="ambient-cube-perspective">
          <motion.div
            className="ambient-cube-scroll-rig"
            style={prefersReduced ? { rotateX: 18, rotateY: 24 } : { rotateX: scrollTiltX, rotateY: scrollSpinY }}
          >
            <motion.div
              className="ambient-cube-orbit"
              animate={animateActive ? { rotateX: [14, 24, 14], rotateY: [0, 360] } : undefined}
              transition={
                animateActive
                  ? {
                      rotateX: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 38, repeat: Infinity, ease: 'linear' }
                    }
                  : undefined
              }
            >
              <WireframeCube variant="primary" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-driven architectural drafting paths (visible edge framing on both mobile & desktop).
 */
export function AmbientScrollPath({ hostRef }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ['start 88%', 'end 20%']
  });

  const smoothDraw = useSpring(scrollYProgress, {
    damping: 200,
    stiffness: 110,
    mass: 0.9
  });

  const secondaryDraw = useTransform(smoothDraw, [0.06, 0.94], [0, 1]);

  return (
    <div className="ambient-scroll-path-layer" aria-hidden="true">
      <svg
        className="ambient-scroll-svg"
        viewBox="0 0 1200 1100"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M 24 40 C 210 150, 90 420, 48 640 C 16 810, 190 980, 410 1060"
          className="ambient-route-stroke is-primary"
          style={prefersReduced ? { pathLength: 1 } : { pathLength: smoothDraw }}
        />
        <motion.path
          d="M 1176 70 C 980 220, 1110 490, 1152 720 C 1180 870, 990 1000, 780 1070"
          className="ambient-route-stroke is-secondary"
          style={prefersReduced ? { pathLength: 1 } : { pathLength: secondaryDraw }}
        />
        <motion.circle
          cx="48"
          cy="640"
          r="5"
          className="ambient-route-node"
          style={prefersReduced ? { opacity: 0.7 } : { opacity: smoothDraw }}
        />
        <motion.circle
          cx="1152"
          cy="720"
          r="5"
          className="ambient-route-node"
          style={prefersReduced ? { opacity: 0.7 } : { opacity: secondaryDraw }}
        />
      </svg>
    </div>
  );
}

/**
 * Counter-rotating concentric architectural rings behind the Certificates receipt stack.
 */
export function AmbientCertRings({ hostRef }) {
  const inView = useViewportActive(hostRef);

  return (
    <div className={`ambient-cert-rings${inView ? '' : ' is-paused'}`} aria-hidden="true">
      <svg className="cert-rings-svg" viewBox="0 0 520 520" fill="none">
        <circle cx="260" cy="260" r="228" className="cert-ring-arc is-outer" />
        <circle cx="260" cy="260" r="168" className="cert-ring-arc is-inner" />
        <line x1="260" y1="16" x2="260" y2="40" className="cert-ring-tick" />
        <line x1="260" y1="480" x2="260" y2="504" className="cert-ring-tick" />
        <line x1="16" y1="260" x2="40" y2="260" className="cert-ring-tick" />
        <line x1="480" y1="260" x2="504" y2="260" className="cert-ring-tick" />
      </svg>
    </div>
  );
}

/**
 * Subtle animated coordinate pulse line along the top edge of the footer.
 */
export function AmbientFooterWave({ hostRef }) {
  const inView = useViewportActive(hostRef);
  return (
    <div className={`ambient-footer-wave${inView ? '' : ' is-paused'}`} aria-hidden="true">
      <span className="footer-wave-runner" />
    </div>
  );
}
