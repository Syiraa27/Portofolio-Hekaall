import React from 'react';
import { motion } from 'framer-motion';

export const REMOTION_EASE = [0.16, 1, 0.3, 1];
export const REMOTION_SPRING = {
  type: 'spring',
  stiffness: 150,
  damping: 20,
  mass: 0.55
};

const maskWordVariants = {
  hidden: {
    y: '108%',
    opacity: 0
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.52,
      ease: REMOTION_EASE
    }
  }
};

/**
 * Remotion-inspired kinetic word-by-word masked headline reveal.
 * Strictly GPU-composited (transform + opacity) with viewport once=true to avoid scroll flicker.
 */
export function KineticWords({
  as = 'h2',
  text = '',
  italicText = '',
  className = '',
  italicClassName = 'serif-italic',
  immediate = false,
  delay = 0,
  stagger = 0.055
}) {
  const Tag = motion[as] || motion.h2;
  const plainWords = text ? text.trim().split(/\s+/) : [];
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

  const motionProps = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.25 } };

  return (
    <Tag
      key={`${text}|${italicText}`}
      className={className}
      variants={containerVariants}
      {...motionProps}
    >
      {plainWords.map((word, idx) => (
        <span key={`p-${idx}`} className="kw-mask">
          <motion.span className="kw-word" variants={maskWordVariants}>
            {word}
          </motion.span>
          {idx < plainWords.length - 1 || italicWords.length > 0 ? '\u00A0' : ''}
        </span>
      ))}
      {italicWords.length > 0 && (
        <em className={italicClassName}>
          {italicWords.map((word, idx) => (
            <span key={`i-${idx}`} className="kw-mask">
              <motion.span className="kw-word" variants={maskWordVariants}>
                {word}
              </motion.span>
              {idx < italicWords.length - 1 ? '\u00A0' : ''}
            </span>
          ))}
        </em>
      )}
    </Tag>
  );
}

/**
 * Deterministic sequence reveal item for list points, timeline entries, and chapters.
 */
export function KineticSequenceItem({
  as = 'div',
  index = 0,
  baseDelay = 0.04,
  stagger = 0.065,
  y = 18,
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
        viewport: { once: true, amount: 0.16 }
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
