import React, { useState, useEffect, useCallback } from 'react';
import { MotionConfig, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import ReceiptsSection from './components/ReceiptsSection.jsx';
import WorkShowcase from './components/WorkShowcase.jsx';
import AboutAndServices from './components/AboutAndServices.jsx';
import ContactSection from './components/ContactSection.jsx';
import ProjectDetailView from './components/ProjectDetailView.jsx';
import CvModal from './components/CvModal.jsx';
import { SHOWCASES } from './data/portfolioData.js';

const getProjectFromHash = () => {
  const hash = window.location.hash || '';
  const m = hash.match(/^#project\/([a-z]+)$/);
  return m && SHOWCASES[m[1]] ? m[1] : null;
};

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_lang');
      return saved === 'id' ? 'id' : 'en';
    } catch (_e) {
      return 'en';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('hekaall_theme_v3');
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_e) {
      return 'light';
    }
  });

  const [activeProject, setActiveProject] = useState(() => getProjectFromHash());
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

  // Keep dedicated project tab synced with browser hash & Android Back button
  useEffect(() => {
    const syncHash = () => {
      setActiveProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  const openProjectTab = useCallback((projectKey) => {
    if (!SHOWCASES[projectKey]) return;
    if (window.location.hash !== `#project/${projectKey}`) {
      window.location.hash = `#project/${projectKey}`;
    } else {
      setActiveProject(projectKey);
    }
  }, []);

  const backToWork = useCallback(() => {
    setActiveProject(null);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#work');
    } else {
      window.location.hash = '#work';
    }
    requestAnimationFrame(() => {
      const workEl = document.getElementById('work');
      if (workEl) workEl.scrollIntoView({ behavior: 'auto' });
    });
  }, []);

  const handleNavigateSection = useCallback((href) => {
    setActiveProject(null);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', href);
    } else {
      window.location.hash = href;
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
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
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content">
        <AnimatePresence mode="wait">
          {activeProject ? (
            <ProjectDetailView
              key={`project-${activeProject}`}
              projectKey={activeProject}
              lang={lang}
              onSelectProject={openProjectTab}
              onBack={backToWork}
            />
          ) : (
            <div key="home-main">
              <HeroSection
                lang={lang}
                onOpenShowcase={openProjectTab}
                onOpenCv={() => setCvOpen(true)}
              />

              <WorkShowcase lang={lang} onOpenProject={openProjectTab} />

              <AboutAndServices
                lang={lang}
                onOpenCv={() => setCvOpen(true)}
                onOpenProject={openProjectTab}
              />

              <ReceiptsSection lang={lang} onOpenCv={() => setCvOpen(true)} />

              <ContactSection lang={lang} />
            </div>
          )}
        </AnimatePresence>
      </main>

      <CvModal open={cvOpen} lang={lang} onClose={handleCloseCv} />
    </MotionConfig>
  );
}
