import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SKILL_CARDS } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticSequenceItem } from './KineticText.jsx';

function StackFolderCard({ card, idx, lang, onOpenProject, cardRef, nextCardRef }) {
  const hasNext = Boolean(nextCardRef);
  const { scrollYProgress } = useScroll({
    target: hasNext ? nextCardRef : cardRef,
    offset: ['start end', 'start 90px']
  });

  const scale = useTransform(scrollYProgress, [0.18, 1], hasNext ? [1, 0.945] : [1, 1]);
  const opacity = useTransform(scrollYProgress, [0.25, 1], hasNext ? [1, 0.68] : [1, 1]);
  const filter = useTransform(
    scrollYProgress,
    [0.28, 1],
    hasNext ? ['blur(0px)', 'blur(2.4px)'] : ['blur(0px)', 'blur(0px)']
  );

  return (
    <article
      ref={cardRef}
      id={`skill-folder-${card.num}`}
      className={`stack-folder-unit is-${card.theme}`}
      style={{ '--stack-index': idx + 1 }}
    >
      <motion.div
        className="stack-folder-depth"
        style={hasNext ? { scale, opacity, filter } : undefined}
      >
        <div className={`stack-folder-body is-${card.theme}`}>
          <div className="folder-card-top">
            <div className="folder-top-left">
              <span className="folder-dot" aria-hidden="true" />
              <span className="folder-kicker">{card.kicker[lang]}</span>
            </div>
            <span className="folder-num-pill">Skill {card.num}</span>
          </div>

          <div className={`folder-media-box${card.portrait ? ' is-portrait' : ''}`}>
            <img
              src={card.image}
              alt={`${card.titleMain[lang]} ${card.titleItalic[lang]}`}
              loading="lazy"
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
  const cardRefs = useRef(SKILL_CARDS.map(() => React.createRef()));

  const scrollToFolder = (num) => {
    const el = document.getElementById(`skill-folder-${num}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services" className="skills-cobalt-band">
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

        {/* Clean static pill index above the deck (never collides with stacked cards) */}
        <div className="skills-jump-pills" role="tablist" aria-label="Jump to skill card">
          {SKILL_CARDS.map((card) => (
            <button
              key={card.num}
              type="button"
              className="skill-jump-pill"
              onClick={() => scrollToFolder(card.num)}
              aria-label={`Jump to skill ${card.num}: ${card.titleMain[lang]}`}
            >
              <span>{card.num}</span>
              <span>{card.titleMain[lang]}</span>
            </button>
          ))}
        </div>

        {/* Clean Stepped Vertical Stack with Gentle Depth Blur & Scale */}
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
