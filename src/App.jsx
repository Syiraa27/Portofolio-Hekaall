import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ReceiptsSection from './components/ReceiptsSection.jsx';
import WorkShowcase from './components/WorkShowcase.jsx';
import AboutAndServices from './components/AboutAndServices.jsx';
import ContactSection from './components/ContactSection.jsx';
import ShowcaseModal from './components/ShowcaseModal.jsx';
import CvModal from './components/CvModal.jsx';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_lang');
      return saved === 'id' ? 'id' : 'en';
    } catch (_e) {
      return 'en';
    }
  });

  // Default to warm editorial daylight (Juno-inspired cream + midnight) with working Midnight dark toggle
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_theme_v3');
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_e) {
      return 'light';
    }
  });

  const [selectedIndexMap, setSelectedIndexMap] = useState({
    spatial: 0,
    workspace: 1,
    hub: 0,
    reels: 0
  });

  const [activeShowcase, setActiveShowcase] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem('hekaall_lang', lang);
    } catch (_e) {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0C0E2B' : '#F6F0E4');
    try {
      localStorage.setItem('hekaall_theme_v3', theme);
    } catch (_e) {}
  }, [theme]);

  const handleSelectPreview = useCallback((suiteId, idx) => {
    setSelectedIndexMap((prev) => ({ ...prev, [suiteId]: idx }));
  }, []);

  const handleCloseShowcase = useCallback(() => {
    setActiveShowcase(null);
  }, []);

  const handleCloseCv = useCallback(() => {
    setCvOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenCv={() => setCvOpen(true)}
      />

      <main id="main-content">
        <HeroSection
          lang={lang}
          onOpenShowcase={(key) => setActiveShowcase(key)}
          onOpenCv={() => setCvOpen(true)}
        />

        <WorkShowcase
          lang={lang}
          selectedIndexMap={selectedIndexMap}
          onSelectPreview={handleSelectPreview}
          onOpenShowcase={(key) => setActiveShowcase(key)}
        />

        <ReceiptsSection lang={lang} onOpenCv={() => setCvOpen(true)} />

        <AboutAndServices lang={lang} onOpenCv={() => setCvOpen(true)} />

        <ContactSection lang={lang} />
      </main>

      <ShowcaseModal
        showcaseKey={activeShowcase}
        initialIndex={activeShowcase ? selectedIndexMap[activeShowcase] : 0}
        lang={lang}
        onClose={handleCloseShowcase}
      />

      <CvModal open={cvOpen} lang={lang} onClose={handleCloseCv} />
    </MotionConfig>
  );
}
