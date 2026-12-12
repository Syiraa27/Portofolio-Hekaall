import React from 'react';
import { SKILL_CARDS } from '../data/portfolioData.js';
import { KineticChars, KineticWordStream, KineticSequenceItem } from './KineticText.jsx';

export default function SkillsDeck({ lang, onOpenProject }) {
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
              {lang === 'id' ? '( keahlian · scroll ke bawah menutup kartu )' : '( capabilities · scroll to stack folders )'}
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

        {/* Sticky Dashed Folder Guide Rail (01 .. 06) */}
        <div className="sticky-folder-rail" role="tablist" aria-label="Jump to skill folder">
          {SKILL_CARDS.map((card) => (
            <button
              key={card.num}
              type="button"
              className="rail-slot-btn"
              onClick={() => scrollToFolder(card.num)}
              aria-label={`Jump to skill ${card.num}: ${card.titleMain[lang]}`}
            >
              {card.num}
            </button>
          ))}
        </div>

        {/* True Vertical Sticky Slide-In Stack: each full card carries its own aligned folder tab */}
        <div className="sticky-folder-stack">
          {SKILL_CARDS.map((card, idx) => (
            <article
              key={card.num}
              id={`skill-folder-${card.num}`}
              className={`stack-folder-unit is-${card.theme}`}
              style={{ '--stack-index': idx + 1 }}
            >
              <div className="folder-tab-row-single">
                <button
                  type="button"
                  className={`attached-folder-tab is-${card.theme}`}
                  style={{ gridColumn: `${idx + 1} / span 1` }}
                  onClick={() => scrollToFolder(card.num)}
                >
                  {card.num}
                </button>
              </div>

              <div className={`stack-folder-body is-${card.theme}`}>
                <div className="folder-card-top">
                  <span className="folder-dot" aria-hidden="true" />
                  <span className="folder-kicker">{card.kicker[lang]}</span>
                </div>

                <div className={`folder-media-box${card.portrait ? ' is-portrait' : ''}`}>
                  <img
                    src={card.image}
                    alt={`${card.titleMain[lang]} ${card.titleItalic[lang]}`}
                    loading="lazy"
                  />
                  <div className="folder-stamp" aria-hidden="true">
                    <span>SKILL {card.num}</span>
                    <strong>✦</strong>
                  </div>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
