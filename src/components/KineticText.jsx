import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';

export const REMOTION_EASE = [0.16, 1, 0.3, 1];
export const REMOTION_SPRING = {
  type: 'spring',
  stiffness: 205,
  damping: 16,
  mass: 0.6
};

const enterCallbacks = new Map();
const exitCallbacks = new Map();
let sharedEnterObs = null;
let sharedExitObs = null;

function getSharedEnterObserver() {
  if (sharedEnterObs || typeof IntersectionObserver === 'undefined') return sharedEnterObs;
  sharedEnterObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const cb = enterCallbacks.get(entry.target);
          if (cb) cb();
        }
      }
    },
    { rootMargin: '-4% 0px -18% 0px', threshold: 0.15 }
  );
  return sharedEnterObs;
}

function getSharedExitObserver() {
  if (sharedExitObs || typeof IntersectionObserver === 'undefined') return sharedExitObs;
  sharedExitObs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          const cb = exitCallbacks.get(entry.target);
          if (cb) cb();
        }
      }
    },
    { rootMargin: '24px 0px 24px 0px', threshold: 0 }
  );
  return sharedExitObs;
}

/**
 * Bidirectional scroll-reveal hook backed by two singleton IntersectionObservers
 * (zero per-component observer allocation overhead) with mount settle guard.
 */
function useScrollReveal(ref, immediate, triggerKey) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    let cancelled = false;
    let observedNode = null;
    let r1 = 0;
    let r2 = 0;

    if (immediate) {
      r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => {
          if (!cancelled) setVisible(true);
        });
      });
    }

    const startTimer = setTimeout(() => {
      if (cancelled || !ref.current) return;
      const node = ref.current;
      observedNode = node;

      const enterObs = getSharedEnterObserver();
      const exitObs = getSharedExitObserver();
      if (enterObs && exitObs) {
        enterCallbacks.set(node, () => {
          if (!cancelled) setVisible(true);
        });
        exitCallbacks.set(node, () => {
          if (!cancelled) setVisible(false);
        });
        enterObs.observe(node);
        exitObs.observe(node);
      }
    }, immediate ? 180 : 120);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      if (r1) cancelAnimationFrame(r1);
      if (r2) cancelAnimationFrame(r2);
      if (observedNode) {
        enterCallbacks.delete(observedNode);
        exitCallbacks.delete(observedNode);
        sharedEnterObs?.unobserve(observedNode);
        sharedExitObs?.unobserve(observedNode);
      }
    };
  }, [immediate, triggerKey]);

  return visible;
}

const wordMaskVariants = {
  hidden: {
    y: '118%',
    opacity: 0,
    scale: 0.94,
    rotate: 2
  },
  visible: {
    y: '0%',
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 205,
      damping: 19,
      mass: 0.62
    }
  }
};

const streamWordVariants = {
  hidden: {
    y: 18,
    opacity: 0,
    scale: 0.93
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 210,
      damping: 20,
      mass: 0.56
    }
  }
};

function renderMaskedWords(str, prefix) {
  const words = str.trim().split(/\s+/);
  return words.map((word, wIdx) => (
    <React.Fragment key={`${prefix}-w-${wIdx}`}>
      <span className="kw-word-mask">
        <motion.span className="kw-word-inner" variants={wordMaskVariants}>
          {word}
        </motion.span>
      </span>
      {wIdx < words.length - 1 ? ' ' : ''}
    </React.Fragment>
  ));
}

/**
 * Remotion-style kinetic masked display headline.
 * Keeps each word as one continuous text run so native OpenType kerning and italic overhangs render cleanly.
 */
export function KineticChars({
  as = 'h2',
  text = '',
  italicText = '',
  className = '',
  italicClassName = 'serif-italic',
  immediate = false,
  delay = 0.04,
  stagger = 0.075,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const fullKey = `${triggerKey}|${text}|${italicText}`;
  const active = useScrollReveal(ref, immediate, fullKey);
  const Tag = motion[as] || motion.h2;
  const hasPlain = Boolean(text && text.trim());
  const hasItalic = Boolean(italicText && italicText.trim());
  const wordStagger = Math.max(0.065, stagger * 1.9);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: wordStagger
      }
    }
  };

  return (
    <Tag
      ref={ref}
      key={fullKey}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={active ? 'visible' : 'hidden'}
    >
      {hasPlain && renderMaskedWords(text, 'p')}
      {hasPlain && hasItalic && ' '}
      {hasItalic && (
        <em className={italicClassName}>
          {renderMaskedWords(italicText, 'i')}
        </em>
      )}
    </Tag>
  );
}

/**
 * Remotion-style word-by-word kinetic text stream for descriptions, taglines, chapters, and timeline copy.
 */
export function KineticWordStream({
  as = 'p',
  text = '',
  italicText = '',
  italicClassName = 'serif-italic',
  className = '',
  immediate = false,
  delay = 0.08,
  stagger = 0.042,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const fullKey = `${triggerKey}|${text.slice(0, 28)}|${italicText}`;
  const active = useScrollReveal(ref, immediate, fullKey);
  const Tag = motion[as] || motion.p;
  const words = text ? text.trim().split(/\s+/) : [];
  const italicWords = italicText ? italicText.trim().split(/\s+/) : [];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger
      }
    }
  };

  return (
    <Tag
      ref={ref}
      key={fullKey}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={active ? 'visible' : 'hidden'}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`w-${idx}`}>
          <motion.span className="ks-word" variants={streamWordVariants}>
            {word}
          </motion.span>
          {idx < words.length - 1 || italicWords.length > 0 ? ' ' : ''}
        </React.Fragment>
      ))}
      {italicWords.length > 0 && (
        <em className={italicClassName}>
          {italicWords.map((word, idx) => (
            <React.Fragment key={`iw-${idx}`}>
              <motion.span className="ks-word" variants={streamWordVariants}>
                {word}
              </motion.span>
              {idx < italicWords.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </em>
      )}
    </Tag>
  );
}

/**
 * Remotion-style sweeping editorial divider rule (draws left-to-right).
 */
export function KineticRule({
  className = 'cs-rule',
  immediate = false,
  delay = 0.22,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const active = useScrollReveal(ref, immediate, triggerKey);

  return (
    <motion.div
      ref={ref}
      key={`rule-${triggerKey}`}
      className={className}
      style={{ transformOrigin: '0% 50%' }}
      initial={{ scaleX: 0, opacity: 0.2 }}
      animate={active ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.2 }}
      transition={{ duration: 0.68, delay: active ? delay : 0, ease: REMOTION_EASE }}
      aria-hidden="true"
    />
  );
}

/**
 * Remotion-style cinematic media & gallery card reveal (spring lift + scale settle).
 * Replays smoothly on scroll down and scroll up with hysteresis anti-flicker.
 */
export function KineticMediaReveal({
  as = 'div',
  index = 0,
  delay = 0.03,
  stagger = 0.08,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const active = useScrollReveal(ref, immediate, triggerKey);
  const Tag = motion[as] || motion.div;
  const computedDelay = immediate ? delay + (index % 3) * stagger : delay + (index % 2) * stagger;

  return (
    <Tag
      ref={ref}
      key={triggerKey ? `media-${triggerKey}` : undefined}
      className={className}
      initial={{ opacity: 0, y: 42, scale: 0.9, rotate: index % 2 === 0 ? -1.2 : 1.2 }}
      animate={
        active
          ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
          : { opacity: 0, y: 42, scale: 0.9, rotate: index % 2 === 0 ? -1.2 : 1.2 }
      }
      transition={{
        type: 'spring',
        stiffness: 165,
        damping: 19,
        mass: 0.68,
        delay: active ? computedDelay : 0
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Deterministic sequence container with bidirectional hysteresis scroll reveal.
 */
export function KineticSequenceItem({
  as = 'div',
  index = 0,
  baseDelay = 0.04,
  stagger = 0.08,
  y = 24,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const active = useScrollReveal(ref, immediate, triggerKey);
  const Tag = motion[as] || motion.div;
  const delay = baseDelay + Math.min(index, 8) * stagger;

  return (
    <Tag
      ref={ref}
      key={triggerKey ? `seq-${triggerKey}` : undefined}
      className={className}
      initial={{ opacity: 0, y, scale: 0.97 }}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale: 0.97 }}
      transition={{ duration: 0.48, delay: active ? delay : 0, ease: REMOTION_EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Remotion-style tabular-nums animated metric counter triggered by bidirectional scroll reveal.
 */
export function KineticCounter({
  target = 0,
  suffix = '',
  pad = 0,
  duration = 850,
  className = '',
  triggerKey = ''
}) {
  const ref = useRef(null);
  const active = useScrollReveal(ref, false, `${triggerKey}|${target}`);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) {
      setVal(0);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  const formatted = pad > 0 ? String(val).padStart(pad, '0') : String(val);

  return (
    <span ref={ref} className={`tabular-counter ${className}`.trim()}>
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Soft blur-up progressive image reveal (zero flash for already-cached images).
 */
export function SmoothImg({ src, alt, className = '', loading = 'lazy', ...rest }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`img-progressive${loaded ? ' is-loaded' : ''}${className ? ` ${className}` : ''}`}
      {...rest}
    />
  );
}

/**
 * Real-time scroll-linked micro-parallax image frame (Apple/Framer style).
 * Strictly GPU-composited transform; keeps subtle overscan so frame edges never reveal gaps.
 */
export function ParallaxImg({ src, alt, className = '', distance = 16, loading = 'lazy' }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={wrapRef} className={`parallax-img-shell ${className}`.trim()}>
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`img-progressive${loaded ? ' is-loaded' : ''}`}
        style={{ y, scale: 1.09 }}
      />
    </div>
  );
}

/**
 * Remotion-inspired top reading timeline scrubber driven by smooth spring scroll progress.
 */
export function RemotionScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  return <motion.div className="remotion-scroll-bar" style={{ scaleX }} aria-hidden="true" />;
}

/**
 * Coding typewriter loop: types character-by-character, pauses, deletes back, and cycles cleanly.
 */
export function KineticTypewriter({
  phrases = [],
  className = '',
  prefix = '>_',
  typeSpeed = 48,
  deleteSpeed = 24,
  holdMs = 1950,
  pauseMs = 280
}) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const keySig = phrases.join('|');
  useEffect(() => {
    setPhraseIdx(0);
    setCharCount(0);
    setDeleting(false);
  }, [keySig]);

  useEffect(() => {
    if (!phrases.length) return undefined;
    const current = phrases[phraseIdx % phrases.length] || '';
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && charCount === current.length) {
      delay = holdMs;
    } else if (deleting && charCount === 0) {
      delay = pauseMs;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % phrases.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [phrases, phraseIdx, charCount, deleting, typeSpeed, deleteSpeed, holdMs, pauseMs]);

  const activePhrase = phrases.length ? phrases[phraseIdx % phrases.length] : '';
  const visibleText = activePhrase.slice(0, charCount);

  return (
    <span className={`tw-shell ${className}`.trim()} aria-label={activePhrase}>
      {prefix && <span className="tw-prefix" aria-hidden="true">{prefix}</span>}
      <span className="tw-text">{visibleText}</span>
      <span className="tw-cursor" aria-hidden="true" />
    </span>
  );
}

/**
 * Slot-rolling editorial button text swap (pure CSS GPU transform on parent hover/focus).
 */
export function RollingLabel({ children, className = '' }) {
  return (
    <span className={`roll-lbl ${className}`.trim()}>
      <span className="roll-lbl-track">
        <span className="roll-lbl-main">{children}</span>
        <span className="roll-lbl-clone" aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

/**
 * Subtle magnetic pull wrapper strictly for mouse pointers (zero interference on touch devices).
 */
export function MagneticWrap({ children, strength = 0.16, maxShift = 6, className = '' }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 22, mass: 0.45 });
  const sy = useSpring(my, { stiffness: 320, damping: 22, mass: 0.45 });

  const handleMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    mx.set(Math.max(-maxShift, Math.min(maxShift, dx)));
    my.set(Math.max(-maxShift, Math.min(maxShift, dy)));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.span
      className={`magnetic-wrap ${className}`.trim()}
      style={{ x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.span>
  );
}

/**
 * Architectural drafting grid + corner registration crosshairs (+) with subtle pointer spotlight.
 */
export function BlueprintBackdrop({ label = 'SCALE 1:100 · CM', className = '' }) {
  const layerRef = useRef(null);

  useEffect(() => {
    const el = layerRef.current;
    const host = el?.parentElement;
    if (!el || !host || typeof window === 'undefined') return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = host.getBoundingClientRect();
      el.style.setProperty('--bp-x', `${Math.round(e.clientX - rect.left)}px`);
      el.style.setProperty('--bp-y', `${Math.round(e.clientY - rect.top)}px`);
      el.style.setProperty('--bp-spot', '1');
    };

    const onLeave = () => {
      el.style.setProperty('--bp-spot', '0');
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave);
    return () => {
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={layerRef} className={`blueprint-backdrop ${className}`.trim()} aria-hidden="true">
      <div className="blueprint-grid-base" />
      <div className="blueprint-grid-spot" />
      <span className="blueprint-cross is-tl">+</span>
      <span className="blueprint-cross is-tr">+</span>
      <span className="blueprint-cross is-bl">+</span>
      <span className="blueprint-cross is-br">+</span>
      {label && <span className="blueprint-spec-tag">{label}</span>}
    </div>
  );
}
