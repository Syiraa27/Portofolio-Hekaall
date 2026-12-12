import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const REMOTION_EASE = [0.16, 1, 0.3, 1];
export const REMOTION_SPRING = {
  type: 'spring',
  stiffness: 240,
  damping: 20,
  mass: 0.55
};

const VIEWPORT_TRIGGER = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -10% 0px'
};

const charVariants = {
  hidden: {
    y: '115%',
    opacity: 0,
    scale: 0.86
  },
  visible: {
    y: '0%',
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 250,
      damping: 20,
      mass: 0.52
    }
  }
};

const streamWordVariants = {
  hidden: {
    y: 13,
    opacity: 0,
    scale: 0.95
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.36,
      ease: REMOTION_EASE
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
  delay = 0.04,
  stagger = 0.026,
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
 * Remotion-style word-by-word kinetic text stream for descriptions, chapters, and timeline copy.
 */
export function KineticWordStream({
  as = 'p',
  text = '',
  className = '',
  immediate = false,
  delay = 0.08,
  stagger = 0.028,
  triggerKey = ''
}) {
  const Tag = motion[as] || motion.p;
  const words = text ? text.trim().split(/\s+/) : [];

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
      key={`${triggerKey}|${text.slice(0, 24)}`}
      className={className}
      variants={containerVariants}
      {...animProps}
    >
      {words.map((word, idx) => (
        <React.Fragment key={idx}>
          <motion.span className="ks-word" variants={streamWordVariants}>
            {word}
          </motion.span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/**
 * Deterministic sequence container for cards, rows, and metadata entries.
 */
export function KineticSequenceItem({
  as = 'div',
  index = 0,
  baseDelay = 0.04,
  stagger = 0.07,
  y = 20,
  immediate = false,
  className = '',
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
      className={className}
      {...animProps}
      transition={{ duration: 0.48, delay, ease: REMOTION_EASE }}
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
