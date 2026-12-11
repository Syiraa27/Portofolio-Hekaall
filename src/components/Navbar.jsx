import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ lang, onToggleLang, theme, onToggleTheme, onOpenCv }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled((window.scrollY || 0) > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-drawer-open', menuOpen);
    return () => document.body.classList.remove('nav-drawer-open');
  }, [menuOpen]);

  const navItems = [
    { href: '#work', label: lang === 'id' ? 'Karya' : 'Work' },
    { href: '#receipts', label: lang === 'id' ? 'Rekam Jejak' : 'Receipts' },
    { href: '#services', label: lang === 'id' ? 'Keahlian' : 'Capabilities' },
    { href: '#contact', label: lang === 'id' ? 'Kontak' : 'Contact' }
  ];

  const handleJump = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="wrap nav-inner">
          <a href="#top" className="brand-mark" aria-label="Hekaall home">
            <span className="brand-name">hekaall</span>
            <span className="brand-tag">’26</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(e) => handleJump(e, item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className="chip-btn mono-chip"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'}
            >
              {lang === 'en' ? 'ID' : 'EN'}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Switch to midnight mode' : 'Switch to warm daylight mode'}
            >
              {theme === 'light' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>

            <button type="button" className="pill-cta desktop-only" onClick={onOpenCv}>
              <span>{lang === 'id' ? 'buka cv' : 'ats cv'}</span>
              <span aria-hidden="true">↗</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="9" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              className="drawer-sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="drawer-head">
                <span className="mono-label">( menu · hekaall.my.id )</span>
                <button type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className="drawer-links">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={(e) => handleJump(e, item.href)}>
                    {item.label}
                  </a>
                ))}
              </div>
              <button
                type="button"
                className="btn-editorial btn-cobalt btn-full"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCv();
                }}
              >
                {lang === 'id' ? 'Buka ATS CV (2026) ↗' : 'Read ATS Resume (2026) ↗'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
