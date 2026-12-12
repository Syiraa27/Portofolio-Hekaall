import React, { useState, useEffect, useRef } from 'react';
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
  const [navHidden, setNavHidden] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const lastScrollY = useRef(0);

  // Track which homepage section is currently in view for active navbar pill
  useEffect(() => {
    if (activeView) {
      setActiveSection(activeView.type === 'certificates' ? '#certificates' : '#work');
      return;
    }
    const ids = ['services', 'work', 'certificates', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    els.forEach((el) => obs.observe(el));

    const onTopReset = () => {
      if ((window.scrollY || 0) < 260) setActiveSection('');
    };
    window.addEventListener('scroll', onTopReset, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onTopReset);
    };
  }, [activeView]);

  // Auto-hide navbar when scrolling down for fullscreen reading; reveal on scroll up or near top
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const delta = y - lastScrollY.current;
        if (y <= 64) {
          setNavHidden(false);
        } else if (delta > 6) {
          setNavHidden(true);
        } else if (delta < -6) {
          setNavHidden(false);
        }
        lastScrollY.current = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-drawer-open', menuOpen);
    return () => document.body.classList.remove('nav-drawer-open');
  }, [menuOpen]);

  const navItems = [
    { href: '#services', label: lang === 'id' ? 'Keahlian' : 'Skills' },
    { href: '#work', label: lang === 'id' ? 'Karya' : 'Work' },
    { href: '#certificates', label: lang === 'id' ? 'Sertifikat' : 'Certificates' },
    { href: '#contact', label: lang === 'id' ? 'Kontak' : 'Contact' }
  ];

  const handleJump = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    setNavHidden(false);
    onNavigateSection(href);
  };

  return (
    <>
      <header className={`floating-nav-wrap${navHidden && !menuOpen ? ' is-hidden' : ''}`}>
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
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        className="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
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
                onClick={onToggleTheme}
                aria-label={theme === 'light' ? 'Switch to midnight mode' : 'Switch to warm daylight mode'}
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
                <span className="mono-label">( Menu · hekaall.my.id )</span>
                <button type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  ×
                </button>
              </div>
              <div className="drawer-links">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className={activeSection === item.href ? 'is-active' : undefined}
                    onClick={(e) => handleJump(e, item.href)}
                  >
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
                {lang === 'id' ? 'Buka CV ATS ↗' : 'Open ATS CV ↗'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
