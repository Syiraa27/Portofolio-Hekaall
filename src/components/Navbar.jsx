import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenCv,
  onNavigateSection,
  activeView = null
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('nav-drawer-open', menuOpen);
    if (!menuOpen) return () => document.body.classList.remove('nav-drawer-open');
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-drawer-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const navItems = [
    { href: '#services', label: lang === 'id' ? 'Keahlian' : 'Skills' },
    { href: '#work', label: lang === 'id' ? 'Karya' : 'Work' },
    { href: '#certificates', label: lang === 'id' ? 'Sertifikat' : 'Certificates' },
    { href: '#contact', label: lang === 'id' ? 'Kontak' : 'Contact' }
  ];

  const activeSection = activeView
    ? activeView.type === 'certificates'
      ? '#certificates'
      : '#work'
    : '';

  const handleJump = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigateSection(href);
  };

  return (
    <>
      {/* Static top-only header: stays strictly at top of page and never floats over content while scrolling */}
      <header className="floating-nav-wrap">
        <div className="wrap">
          <div className="floating-pill-nav">
            <a href="#top" className="pill-brand" onClick={(e) => handleJump(e, '#top')} aria-label="Hekaall home">
              <span className="pill-brand-name">hekaall</span>
            </a>

            <nav className="pill-desktop-links" aria-label="Primary navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={isActive ? 'is-active' : undefined}
                    onClick={(e) => handleJump(e, item.href)}
                  >
                    <span className="nav-link-txt">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="pill-nav-actions">
              <button
                type="button"
                className="pill-mini-btn"
                onClick={onToggleLang}
                aria-label={lang === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'}
              >
                {lang === 'en' ? 'ID' : 'EN'}
              </button>

              <button
                type="button"
                className="pill-mini-btn"
                onClick={(e) => onToggleTheme(e)}
                aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              >
                {theme === 'light' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" strokeLinecap="round" />
                  </svg>
                )}
              </button>

              <button type="button" className="pill-lime-cta desktop-only" onClick={onOpenCv}>
                <span>{lang === 'id' ? 'CV ATS' : 'ATS CV'}</span>
                <span aria-hidden="true">↗</span>
              </button>

              <button
                type="button"
                className="pill-lime-burger mobile-only"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <line x1="5" y1="9" x2="19" y2="9" />
                  <line x1="5" y1="15" x2="19" y2="15" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="juno-menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              className="juno-menu-card"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28, mass: 0.72 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="juno-menu-top">
                <a
                  href="#top"
                  className="juno-menu-brand"
                  onClick={(e) => handleJump(e, '#top')}
                >
                  hekaall
                </a>
                <div className="juno-menu-controls">
                  <button
                    type="button"
                    className="juno-menu-ghost"
                    onClick={onToggleLang}
                    aria-label={lang === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'}
                  >
                    {lang === 'en' ? 'ID' : 'EN'}
                  </button>
                  <button
                    type="button"
                    className="juno-menu-ghost"
                    onClick={onToggleTheme}
                    aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                  >
                    {theme === 'light' ? (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="4.5" />
                        <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                  <button
                    type="button"
                    className="juno-menu-close"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                      <line x1="6" y1="6" x2="18" y2="18" />
                      <line x1="18" y1="6" x2="6" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>

              <nav className="juno-menu-links" aria-label="Mobile menu links">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.href;
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className={isActive ? 'is-active' : undefined}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + idx * 0.045,
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1]
                      }}
                      onClick={(e) => handleJump(e, item.href)}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="juno-menu-dot" aria-hidden="true" />}
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                className="juno-menu-foot"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  className="juno-menu-cta"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCv();
                  }}
                >
                  <span>{lang === 'id' ? 'Buka CV ATS' : 'Open ATS CV'}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
