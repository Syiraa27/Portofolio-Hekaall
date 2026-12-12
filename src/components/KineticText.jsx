import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';

export const REMOTION_EASE = [0.16, 1, 0.3, 1];
export const REMOTION_SPRING = {
  type: 'spring',
  stiffness: 200,
  damping: 16,
  mass: 0.62
};

const INVIEW_OPTS = {
  once: true,
  amount: 0.22,
  margin: '0px 0px -10% 0px'
};

function useRemotionTrigger(ref, immediate, triggerKey) {
  const inView = useInView(ref, INVIEW_OPTS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!immediate) return;
    setMounted(false);
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setMounted(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      if (r2) cancelAnimationFrame(r2);
    };
  }, [immediate, triggerKey]);

  return immediate ? mounted : inView;
}

const charVariants = {
  hidden: {
    y: '130%',
    opacity: 0,
    scale: 0.78,
    rotate: 5
  },
  visible: {
    y: '0%',
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 210,
      damping: 16,
      mass: 0.6
    }
  }
};

const streamWordVariants = {
  hidden: {
    y: 20,
    opacity: 0,
    scale: 0.9
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 210,
      damping: 19,
      mass: 0.56
    }
  }
};

function renderCharWords(str, prefix) {
  const words = str.trim().split(/\s+/);
  return words.map((word, wIdx) => (
    <React.Fragment key={`${prefix}-w-${wIdx}`}>
      <span className="kc-word">
        {Array.from(word).map((ch, cIdx) => (
          <span key={`${prefix}-c-${wIdx}-${cIdx}`} className="kc-char-mask">
            <motion.span className="kc-char" variants={charVariants}>
              {ch}
            </motion.span>
          </span>
        ))}
      </span>
      {wIdx < words.length - 1 ? ' ' : ''}
    </React.Fragment>
  ));
}

/**
 * Remotion-style kinetic character-by-character display title.
 * Driven by explicit useInView / double-rAF mount so parent motion containers never swallow it.
 */
export function KineticChars({
  as = 'h2',
  text = '',
  italicText = '',
  className = '',
  italicClassName = 'serif-italic',
  immediate = false,
  delay = 0.06,
  stagger = 0.04,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const fullKey = `${triggerKey}|${text}|${italicText}`;
  const active = useRemotionTrigger(ref, immediate, fullKey);
  const Tag = motion[as] || motion.h2;
  const hasPlain = Boolean(text && text.trim());
  const hasItalic = Boolean(italicText && italicText.trim());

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
      {hasPlain && renderCharWords(text, 'p')}
      {hasPlain && hasItalic && ' '}
      {hasItalic && (
        <em className={italicClassName}>
          {renderCharWords(italicText, 'i')}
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
  delay = 0.1,
  stagger = 0.042,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const fullKey = `${triggerKey}|${text.slice(0, 28)}|${italicText}`;
  const active = useRemotionTrigger(ref, immediate, fullKey);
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
  delay = 0.25,
  triggerKey = ''
}) {
  const ref = useRef(null);
  const active = useRemotionTrigger(ref, immediate, triggerKey);

  return (
    <motion.div
      ref={ref}
      key={`rule-${triggerKey}`}
      className={className}
      style={{ transformOrigin: '0% 50%' }}
      initial={{ scaleX: 0, opacity: 0.2 }}
      animate={active ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.2 }}
      transition={{ duration: 0.7, delay, ease: REMOTION_EASE }}
      aria-hidden="true"
    />
  );
}

/**
 * Remotion-style cinematic media & gallery card reveal (curtain + spring lift + scale settle).
 * Each image card observes its own scroll viewport independently so cards pop in one by one cleanly.
 */
export function KineticMediaReveal({
  as = 'div',
  index = 0,
  delay = 0.04,
  stagger = 0.08,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const active = useRemotionTrigger(ref, immediate, triggerKey);
  const Tag = motion[as] || motion.div;
  const computedDelay = immediate ? delay + (index % 3) * stagger : delay + (index % 2) * stagger;

  return (
    <Tag
      ref={ref}
      key={triggerKey ? `media-${triggerKey}` : undefined}
      className={className}
      initial={{ opacity: 0, y: 44, scale: 0.9, rotate: index % 2 === 0 ? -1.2 : 1.2 }}
      animate={
        active
          ? { opacity: 1, y: 0, scale: 1, rotate: 0 }
          : { opacity: 0, y: 44, scale: 0.9, rotate: index % 2 === 0 ? -1.2 : 1.2 }
      }
      transition={{
        type: 'spring',
        stiffness: 165,
        damping: 19,
        mass: 0.68,
        delay: computedDelay
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Deterministic sequence container driven by explicit useInView / mount trigger.
 */
export function KineticSequenceItem({
  as = 'div',
  index = 0,
  baseDelay = 0.05,
  stagger = 0.085,
  y = 26,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const active = useRemotionTrigger(ref, immediate, triggerKey);
  const Tag = motion[as] || motion.div;
  const delay = baseDelay + Math.min(index, 8) * stagger;

  return (
    <Tag
      ref={ref}
      key={triggerKey ? `seq-${triggerKey}` : undefined}
      className={className}
      initial={{ opacity: 0, y, scale: 0.97 }}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale: 0.97 }}
      transition={{ duration: 0.52, delay, ease: REMOTION_EASE }}
      {...rest}
    >
      {children}
    </Tag>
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
