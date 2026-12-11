import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_CARDS } from '../data/portfolioData.js';

export default function SkillsDeck({ lang, onOpenProject }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = SKILL_CARDS.length;
  const activeCard = SKILL_CARDS[activeIdx];
  const prevCard = activeIdx > 0 ? SKILL_CARDS[activeIdx - 1] : null;

  const goTo = (nextIdx) => {
    const wrapped = (nextIdx + total) % total;
    setDirection(wrapped >= activeIdx ? 1 : -1);
    setActiveIdx(wrapped);
  };

  const handleDragEnd = (_e, info) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goTo(activeIdx + 1);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goTo(activeIdx - 1);
    }
  };

  return (
    <section id="services" className="skills-cobalt-band">
      <div className="wrap skills-deck-wrap">
        <div className="skills-cobalt-head">
          <div>
            <span className="cobalt-mono-label">
              {lang === 'id' ? '( keahlian · geser atau pilih tab )' : '( capabilities · swipe or tap tabs )'}
            </span>
            <h2 className="cobalt-h2">
              {lang === 'id' ? (
                <>
                  Apa yang saya <em className="serif-italic">kerjakan.</em>
                </>
              ) : (
                <>
                  What I <em className="serif-italic">build &amp; run.</em>
                </>
              )}
            </h2>
          </div>

          <div className="deck-nav-controls">
            <button
              type="button"
              className="deck-circle-btn"
              onClick={() => goTo(activeIdx - 1)}
              aria-label={lang === 'id' ? 'Keahlian sebelumnya' : 'Previous skill card'}
            >
              ‹
            </button>
            <span className="deck-counter">{activeCard.num} / 0{total}</span>
            <button
              type="button"
              className="deck-circle-btn"
              onClick={() => goTo(activeIdx + 1)}
              aria-label={lang === 'id' ? 'Keahlian berikutnya' : 'Next skill card'}
            >
              ›
            </button>
          </div>
        </div>

        {/* File-Folder Numbered Tabs Row (01 .. 06) */}
        <div className="folder-tabs-row" role="tablist" aria-label="Skill folders">
          {SKILL_CARDS.map((card, idx) => {
            const isCurrent = idx === activeIdx;
            const isVisited = idx < activeIdx;
            return (
              <button
                key={card.num}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                className={`folder-tab is-${card.theme}${isCurrent ? ' is-current' : ''}${isVisited ? ' is-visited' : ''}`}
                onClick={() => goTo(idx)}
              >
                {card.num}
              </button>
            );
          })}
        </div>

        {/* Stacking & Swipeable Folder Card Stage */}
        <div className="folder-deck-stage">
          {prevCard && (
            <div className={`folder-card-ghost is-${prevCard.theme}`} aria-hidden="true">
              <div className="folder-card-top">
                <span className="folder-dot" />
                <span>{prevCard.kicker[lang]}</span>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeCard.num}
              custom={direction}
              className={`folder-card is-${activeCard.theme}`}
              initial={{ opacity: 0, x: direction > 0 ? 52 : -52, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -52 : 52, y: -8, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
            >
              <div className="folder-card-top">
                <span className="folder-dot" aria-hidden="true" />
                <span className="folder-kicker">{activeCard.kicker[lang]}</span>
              </div>

              <div className={`folder-media-box${activeCard.portrait ? ' is-portrait' : ''}`}>
                <img
                  src={activeCard.image}
                  alt={`${activeCard.titleMain[lang]} ${activeCard.titleItalic[lang]}`}
                  draggable={false}
                />
                <div className="folder-stamp" aria-hidden="true">
                  <span>SKILL {activeCard.num}</span>
                  <strong>✦</strong>
                </div>
              </div>

              <div className="folder-copy">
                <h3>
                  <span>{activeCard.titleMain[lang]} </span>
                  <em className="serif-italic">{activeCard.titleItalic[lang]}</em>
                </h3>
                <p>{activeCard.desc[lang]}</p>
              </div>

              <div className="folder-card-foot">
                <span className="folder-tags">{activeCard.tags}</span>
                <button
                  type="button"
                  className="folder-go-btn"
                  onClick={() => onOpenProject(activeCard.projectKey)}
                  aria-label={`Open related ${activeCard.titleMain[lang]} project`}
                >
                  ↗
                </button>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <p className="deck-swipe-hint">
          {lang === 'id'
            ? '( geser kartu kiri/kanan atau ketuk tab 01–06 )'
            : '( swipe card left/right or tap folder tabs 01–06 )'}
        </p>
      </div>
    </section>
  );
}
