import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const REMOTION_EASE = [0.16, 1, 0.3, 1];
export const REMOTION_SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 17,
  mass: 0.58
};

export const VIEWPORT_TRIGGER = {
  once: true,
  amount: 0.16,
  margin: '0px 0px -8% 0px'
};

const charVariants = {
  hidden: {
    y: '125%',
    opacity: 0,
    scale: 0.82,
    rotate: 3.5
  },
  visible: {
    y: '0%',
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: 'spring',
      stiffness: 215,
      damping: 17,
      mass: 0.58
    }
  }
};

const streamWordVariants = {
  hidden: {
    y: 16,
    opacity: 0,
    scale: 0.94
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 240,
      damping: 22,
      mass: 0.52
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
 * Groups characters per word so line wrapping never splits a word mid-letter.
 */
export function KineticChars({
  as = 'h2',
  text = '',
  italicText = '',
  className = '',
  italicClassName = 'serif-italic',
  immediate = false,
  delay = 0.06,
  stagger = 0.036,
  triggerKey = ''
}) {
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

  const animProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: VIEWPORT_TRIGGER };

  return (
    <Tag
      key={`${triggerKey}|${text}|${italicText}`}
      className={className}
      variants={containerVariants}
      {...animProps}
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
 * Supports optional italicText suffix rendered in Instrument Serif.
 */
export function KineticWordStream({
  as = 'p',
  text = '',
  italicText = '',
  italicClassName = 'serif-italic',
  className = '',
  immediate = false,
  delay = 0.1,
  stagger = 0.032,
  triggerKey = ''
}) {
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

  const animProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: VIEWPORT_TRIGGER };

  return (
    <Tag
      key={`${triggerKey}|${text.slice(0, 24)}|${italicText}`}
      className={className}
      variants={containerVariants}
      {...animProps}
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
  delay = 0.28,
  triggerKey = ''
}) {
  const animProps = immediate
    ? { initial: { scaleX: 0, opacity: 0.4 }, animate: { scaleX: 1, opacity: 1 } }
    : {
        initial: { scaleX: 0, opacity: 0.4 },
        whileInView: { scaleX: 1, opacity: 1 },
        viewport: VIEWPORT_TRIGGER
      };

  return (
    <motion.div
      key={`rule-${triggerKey}`}
      className={className}
      style={{ transformOrigin: '0% 50%' }}
      {...animProps}
      transition={{ duration: 0.62, delay, ease: REMOTION_EASE }}
      aria-hidden="true"
    />
  );
}

/**
 * Remotion-style cinematic media & card reveal (curtain rise + smooth scale settle).
 */
export function KineticMediaReveal({
  as = 'div',
  index = 0,
  delay = 0,
  stagger = 0.08,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const Tag = motion[as] || motion.div;
  const computedDelay = delay + (index % 3) * stagger;

  const animProps = immediate
    ? {
        initial: { opacity: 0, y: 28, scale: 0.94 },
        animate: { opacity: 1, y: 0, scale: 1 }
      }
    : {
        initial: { opacity: 0, y: 30, scale: 0.94 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: VIEWPORT_TRIGGER
      };

  return (
    <Tag
      key={triggerKey ? `media-${triggerKey}` : undefined}
      className={className}
      {...animProps}
      transition={{
        type: 'spring',
        stiffness: 170,
        damping: 22,
        mass: 0.65,
        delay: computedDelay
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Deterministic sequence container for cards, rows, and metadata entries.
 */
export function KineticSequenceItem({
  as = 'div',
  index = 0,
  baseDelay = 0.06,
  stagger = 0.08,
  y = 22,
  immediate = false,
  className = '',
  triggerKey = '',
  children,
  ...rest
}) {
  const Tag = motion[as] || motion.div;
  const delay = baseDelay + Math.min(index, 8) * stagger;

  const animProps = immediate
    ? {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 }
      }
    : {
        initial: { opacity: 0, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: VIEWPORT_TRIGGER
      };

  return (
    <Tag
      key={triggerKey ? `seq-${triggerKey}` : undefined}
      className={className}
      {...animProps}
      transition={{ duration: 0.5, delay, ease: REMOTION_EASE }}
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
