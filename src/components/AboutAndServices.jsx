import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { TIMELINE } from '../data/portfolioData.js';
import {
  KineticChars,
  KineticWordStream,
  KineticSequenceItem,
  RollingLabel,
  MagneticWrap
} from './KineticText.jsx';

export default function AboutAndServices({ lang, onOpenCv }) {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 76%', 'end 68%']
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001
  });

  return (
    <section id="timeline" className="section-pad">
      <div className="wrap">
        <div className="section-head-row">
          <div>
            <KineticSequenceItem as="span" index={0} y={10} className="mono-label">
              {lang === 'id' ? '( Pengalaman & Pendidikan · 2019–2026 )' : '( Experience & Education · 2019–2026 )'}
            </KineticSequenceItem>
            <KineticChars
              as="h2"
              className="editorial-h2"
              text={lang === 'id' ? 'Rekam jejak' : 'Career'}
              italicText={lang === 'id' ? 'lapangan & digital.' : 'timeline.'}
              stagger={0.025}
              triggerKey={`tl-h2-${lang}`}
            />
          </div>

          <MagneticWrap>
            <button type="button" className="btn-editorial btn-ink-outline has-roll" onClick={onOpenCv}>
              <RollingLabel>{lang === 'id' ? 'Unduh / Buka CV ATS' : 'View / Download ATS CV'}</RollingLabel>
              <span aria-hidden="true">↗</span>
            </button>
          </MagneticWrap>
        </div>

        <div ref={railRef} className="timeline-rail-wrap">
          <div className="timeline-rail-track" aria-hidden="true">
            <motion.span className="timeline-rail-fill" style={{ scaleY: railScaleY }} />
          </div>

          <div className="timeline-table">
            {TIMELINE.map((row, idx) => (
              <KineticSequenceItem
                as="article"
                key={row.role + row.year}
                index={idx}
                baseDelay={0.04}
                stagger={0.075}
                y={18}
                className="timeline-item"
              >
                <span className="timeline-node-dot" aria-hidden="true" />
                <span className="tl-year">{row.year}</span>
                <div className="tl-role">
                  <KineticChars
                    as="h3"
                    text={row.role}
                    stagger={0.016}
                    delay={0.06}
                    triggerKey={`tl-r-${idx}-${lang}`}
                  />
                  <span>{row.org}</span>
                </div>
                <KineticWordStream
                  as="p"
                  className="tl-desc"
                  text={row.desc[lang]}
                  delay={0.12}
                  stagger={0.02}
                  triggerKey={`tl-d-${idx}-${lang}`}
                />
              </KineticSequenceItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
