import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SKILL_CARDS } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticSequenceItem, SmoothImg } from './KineticText.jsx';
import { AmbientScrollPath } from './AmbientMotion.jsx';

function StackFolderCard({ card, idx, lang, onOpenProject, cardRef, nextCardRef }) {
  const hasNext = Boolean(nextCardRef);
  const { scrollYProgress } = useScroll({
    target: hasNext ? nextCardRef : cardRef,
    offset: ['start end', 'start 90px']
  });

  // Pure GPU compositor-only transforms (no per-frame CSS filter re-rasterization!)
  const scale = useTransform(scrollYProgress, [0.16, 1], hasNext ? [1, 0.945] : [1, 1]);
  const veilOpacity = useTransform(scrollYProgress, [0.22, 0.96], hasNext ? [0, 1] : [0, 0]);

  return (
    <article
      ref={cardRef}
      id={`skill-folder-${card.num}`}
      className={`stack-folder-unit is-${card.theme}`}
      style={{ '--stack-index': idx + 1 }}
    >
      <motion.div
        className="stack-folder-depth"
        style={hasNext ? { scale } : undefined}
      >
        <div className={`stack-folder-body is-${card.theme}`}>
          {hasNext && (
            <motion.div
              className="stack-blur-veil"
              style={{ opacity: veilOpacity }}
              aria-hidden="true"
            />
          )}

          <div className="folder-card-top">
            <div className="folder-top-left">
              <span className="folder-dot" aria-hidden="true" />
              <span className="folder-kicker">{card.kicker[lang]}</span>
            </div>
            <span className="folder-num-pill">Skill {card.num}</span>
          </div>

          <div className={`folder-media-box${card.portrait ? ' is-portrait' : ''}`}>
            <SmoothImg
              src={card.image}
              alt={`${card.titleMain[lang]} ${card.titleItalic[lang]}`}
            />
          </div>

          <div className="folder-copy">
            <KineticChars
              as="h3"
              text={card.titleMain[lang]}
              italicText={card.titleItalic[lang]}
              stagger={0.022}
              triggerKey={`skill-title-${card.num}-${lang}`}
            />
            <KineticWordStream
              as="p"
              text={card.desc[lang]}
              delay={0.14}
              stagger={0.024}
              triggerKey={`skill-desc-${card.num}-${lang}`}
            />
          </div>

          <div className="folder-card-foot">
            <span className="folder-tags">{card.tags}</span>
            <button
              type="button"
              className="folder-go-btn"
              onClick={() => onOpenProject(card.projectKey)}
              aria-label={`Open related ${card.titleMain[lang]} project`}
            >
              ↗
            </button>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export default function SkillsDeck({ lang, onOpenProject }) {
  const sectionRef = useRef(null);
  const cardRefs = useRef(SKILL_CARDS.map(() => React.createRef()));
  const [activeNum, setActiveNum] = useState(SKILL_CARDS[0]?.num || '01');

  useEffect(() => {
    let raf = 0;
    const updateActive = () => {
      raf = 0;
      let current = SKILL_CARDS[0]?.num || '01';
      for (let i = 0; i < SKILL_CARDS.length; i += 1) {
        const el = cardRefs.current[i]?.current;
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 190) {
          current = SKILL_CARDS[i].num;
        }
      }
      setActiveNum((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToFolder = (num) => {
    setActiveNum(num);
    const el = document.getElementById(`skill-folder-${num}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section ref={sectionRef} id="services" className="skills-cobalt-band">
      <AmbientScrollPath hostRef={sectionRef} />
      <div className="wrap skills-stack-wrap">
        <div className="skills-cobalt-head">
          <div>
            <KineticSequenceItem as="span" index={0} y={10} className="cobalt-mono-label">
              {lang === 'id' ? '( Keahlian · Scroll ke Bawah Menutup Kartu )' : '( Capabilities · Scroll to Stack Cards )'}
            </KineticSequenceItem>
            <KineticChars
              as="h2"
              className="cobalt-h2"
              text={lang === 'id' ? 'Apa yang saya' : 'What I'}
              italicText={lang === 'id' ? 'kerjakan.' : 'build & run.'}
              triggerKey={`skills-h2-${lang}`}
            />
          </div>
        </div>

        {/* Scroll-synced active pill index above the deck */}
        <div className="skills-jump-pills" role="tablist" aria-label="Jump to skill card">
          {SKILL_CARDS.map((card) => {
            const isActive = activeNum === card.num;
            return (
              <button
                key={card.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`skill-jump-pill${isActive ? ' is-active' : ''}`}
                onClick={() => scrollToFolder(card.num)}
                aria-label={`Jump to skill ${card.num}: ${card.titleMain[lang]}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillJumpBg"
                    className="skill-jump-active-bg"
                    transition={{ type: 'spring', stiffness: 390, damping: 32 }}
                  />
                )}
                <span className="skill-jump-pill-content">
                  <span>{card.num}</span>
                  <span>{card.titleMain[lang]}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* GPU-Optimized Stepped Stack with Static Frosted Blur Veil */}
        <div className="sticky-folder-stack">
          {SKILL_CARDS.map((card, idx) => (
            <StackFolderCard
              key={card.num}
              card={card}
              idx={idx}
              lang={lang}
              onOpenProject={onOpenProject}
              cardRef={cardRefs.current[idx]}
              nextCardRef={idx < SKILL_CARDS.length - 1 ? cardRefs.current[idx + 1] : null}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
